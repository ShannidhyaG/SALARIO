
import { jsPDF } from 'jspdf';
import { Employee, AppSettings } from '../types';
import { calculateLeaveDeduction, calculateTax, calculateNetPay } from './financials';

export const generatePayslip = (employee: Employee, settings: AppSettings, month: string = "October") => {
  const doc = new jsPDF();
  
  const basicSalary = employee.monthlyIncome;
  const leavesTaken = employee.currentMonthLeaves || 0;
  
  const leaveDeduction = calculateLeaveDeduction(basicSalary, leavesTaken);
  const taxAmount = calculateTax(basicSalary, leaveDeduction);
  const netPay = calculateNetPay(basicSalary, leavesTaken);
  
  const currencySymbol = settings.currency === 'USD' ? '$' : settings.currency === 'EUR' ? '€' : '₹';

  // Branding Header
  const isEmployee = employee.role === 'employee';
  const primaryColor = isEmployee ? [249, 115, 22] : [16, 185, 129]; // Orange for Employee, Emerald for Admin
  
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, 210, 50, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.text('SALARIO PAYROLL', 105, 25, { align: 'center' });
  doc.setFontSize(12);
  doc.text(`Monthly Earnings Statement: ${month} 2026`, 105, 35, { align: 'center' });

  // Employee Information
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(14);
  doc.text('Employee Information', 20, 70);
  doc.setDrawColor(226, 232, 240);
  doc.line(20, 75, 190, 75);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Full Name:', 20, 85);
  doc.setFont('helvetica', 'normal');
  doc.text(employee.fullName, 60, 85);

  doc.setFont('helvetica', 'bold');
  doc.text('UID / ID:', 20, 95);
  doc.setFont('helvetica', 'normal');
  doc.text(employee.id, 60, 95);

  doc.setFont('helvetica', 'bold');
  doc.text('Designation:', 20, 105);
  doc.setFont('helvetica', 'normal');
  doc.text(employee.position, 60, 105);

  // Financial Summary
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Earning & Deduction Details', 20, 125);
  doc.line(20, 130, 190, 130);

  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  
  doc.text('Monthly Base Salary', 20, 145);
  doc.text(`${currencySymbol}${basicSalary.toLocaleString()}`, 170, 145, { align: 'right' });

  doc.setTextColor(153, 27, 27); // Red for deductions
  doc.text(`Leave Deductions (${leavesTaken} days)`, 20, 155);
  doc.text(`- ${currencySymbol}${leaveDeduction.toLocaleString()}`, 170, 155, { align: 'right' });

  doc.text(`Taxation (10% of Taxable)`, 20, 165);
  doc.text(`- ${currencySymbol}${taxAmount.toLocaleString()}`, 170, 165, { align: 'right' });

  // Net Pay Highlight
  doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.line(20, 175, 190, 175);
  
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('NET TAKE-HOME:', 20, 190);
  doc.text(`${currencySymbol}${netPay.toLocaleString()}`, 170, 190, { align: 'right' });

  // Footer
  doc.setTextColor(148, 163, 184);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'italic');
  doc.text('Verified Digital Document by Salario AI. No physical signature required.', 105, 280, { align: 'center' });

  doc.save(`Payslip_${employee.fullName.replace(/\s+/g, '_')}_${month}.pdf`);
};
