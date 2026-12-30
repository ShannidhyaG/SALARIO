
import { GoogleGenAI } from "@google/genai";
import { Employee } from "../types";
import { calculateLeaveDeduction, calculateTax, calculateNetPay } from "../utils/financials";

export class GeminiService {
  async getChatResponse(message: string, employees: Employee[], isAdmin: boolean = true, loggedInEmployeeId?: string) {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    let systemInstruction = "";
    
    if (isAdmin) {
      const totalExpenditure = employees.reduce((sum, emp) => sum + emp.monthlyIncome, 0);
      systemInstruction = `
        You are the "Salario Admin Architect".
        System Stats:
        - Total Employees: ${employees.length}
        - Total Monthly Payroll: ₹${totalExpenditure.toLocaleString()}
        
        Guidelines:
        - Assist with headcount management, budgeting, and financial scaling.
        - If asked about specific employees, refer to the directory.
        - Keep answers professional, concise, and focused on operational efficiency.
      `;
    } else {
      const emp = employees.find(e => e.id === loggedInEmployeeId);
      const leaves = emp?.currentMonthLeaves || 0;
      const salary = emp?.monthlyIncome || 0;
      const deduction = calculateLeaveDeduction(salary, leaves);
      const net = calculateNetPay(salary, leaves);
      
      systemInstruction = `
        You are the "Personal Finance Assistant" for ${emp?.fullName || 'an employee'} (UID: ${loggedInEmployeeId}).
        Profile Info:
        - Monthly Salary: ₹${salary.toLocaleString()}
        - Leaves Taken: ${leaves}
        - Estimated Deduction: ₹${deduction.toLocaleString()}
        - Estimated Net Pay: ₹${net.toLocaleString()}
        
        Corporate Leave & Slab Policy:
        1. Grace Period: 4 days per month are FREE (no deduction).
        2. Chargeable Leaves: Starts from day 5. Count = (Total Leaves - 4).
        3. Deduction Slabs based on Monthly Salary:
           - ₹10k - ₹40k: ₹100 per chargeable day.
           - ₹41k - ₹90k: ₹250 per chargeable day.
           - > ₹90k: ₹500 per chargeable day.
        
        Behavior:
        - Explain salary deductions clearly based on these slabs.
        - If a user has 4 or fewer leaves, confirm that NO money will be cut for attendance.
        - Be encouraging and clear.
      `;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: message,
        config: {
          systemInstruction,
        },
      });

      return response.text || "I was unable to retrieve an answer at this moment.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "The AI core is busy processing payroll. Please retry in a few seconds.";
    }
  }
}

export const geminiService = new GeminiService();
