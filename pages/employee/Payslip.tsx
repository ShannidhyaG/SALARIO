
import React, { useState } from 'react';
import { FileText, Download, ChevronDown, CheckCircle, FileCheck, Calculator, ShieldCheck } from 'lucide-react';
import { Employee, AppSettings } from '../../types';
// Fixed: Imported calculateLeaveDeduction from financials instead of pdfGenerator
import { generatePayslip } from '../../utils/pdfGenerator';
import { calculateLeaveDeduction } from '../../utils/financials';

interface PayslipProps {
  employee: Employee;
  settings: AppSettings;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December"
];

const EmployeePayslip: React.FC<PayslipProps> = ({ employee, settings }) => {
  const [selectedMonth, setSelectedMonth] = useState(MONTHS[new Date().getMonth()]);
  const [isDownloading, setIsDownloading] = useState(false);

  // Dynamic calculations for preview
  const taxRate = 10;
  const basicSalary = employee.monthlyIncome;
  const leavesTaken = employee.currentMonthLeaves || 0;
  const leaveDeduction = calculateLeaveDeduction(basicSalary, leavesTaken);
  const taxDeduction = basicSalary * (taxRate / 100);
  const netPay = Math.max(0, basicSalary - leaveDeduction - taxDeduction);

  const handleDownload = () => {
    setIsDownloading(true);
    // Simulating generation delay for UX
    setTimeout(() => {
      generatePayslip(employee, settings, selectedMonth);
      setIsDownloading(false);
    }, 1200);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-black text-slate-800 tracking-tight">Statement Center</h1>
        <p className="text-slate-500 font-medium">Verify your income and download official certificates.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Requirement 4: Action Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-2xl text-center relative overflow-hidden h-full flex flex-col justify-center">
            <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-orange-400 to-orange-600" />
            
            <div className="bg-orange-50 text-orange-600 p-10 rounded-[3rem] w-fit mx-auto mb-10 shadow-inner">
              <FileText size={72} />
            </div>
            
            <h3 className="text-3xl font-black text-slate-800 mb-4 tracking-tight">Request Payslip</h3>
            <p className="text-slate-500 mb-12 font-medium leading-relaxed">
              Select the billing cycle to retrieve your verified digital certificate.
            </p>
            
            <div className="space-y-8 text-left">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 ml-4">Select Period</label>
                <div className="relative group">
                  <select 
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="w-full h-20 px-10 bg-slate-50 border border-slate-200 rounded-[2rem] font-black text-slate-700 focus:outline-none focus:ring-4 focus:ring-orange-100 appearance-none cursor-pointer text-xl transition-all hover:bg-white"
                  >
                    {MONTHS.map(m => <option key={m} value={m}>{m} 2026</option>)}
                  </select>
                  <ChevronDown className="absolute right-8 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-orange-500 transition-colors pointer-events-none" size={28} />
                </div>
              </div>
              
              <button 
                onClick={handleDownload}
                disabled={isDownloading}
                className="w-full h-20 bg-slate-900 text-white font-black text-sm uppercase tracking-[0.2em] rounded-[2rem] shadow-2xl hover:bg-black transition-all active:scale-95 flex items-center justify-center space-x-4 group disabled:opacity-70"
              >
                {isDownloading ? (
                  <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Download size={32} className="group-hover:translate-y-1 transition-transform" />
                    <span>Download Slip</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Breakdown Preview */}
        <div className="lg:col-span-3">
          <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-2xl h-full flex flex-col">
            <div className="flex items-center justify-between mb-12 border-b border-slate-50 pb-8">
              <div className="flex items-center space-x-5">
                <div className="p-4 bg-emerald-50 text-emerald-600 rounded-3xl">
                  <Calculator size={32} />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-slate-800 tracking-tight">Cycle Estimate</h4>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{selectedMonth} Projection</p>
                </div>
              </div>
              <div className="text-right">
                <div className="inline-flex items-center px-4 py-2 bg-emerald-50 text-emerald-700 rounded-2xl text-[10px] font-black tracking-widest uppercase border border-emerald-100">
                  <ShieldCheck size={14} className="mr-2" />
                  Verified
                </div>
              </div>
            </div>

            <div className="space-y-6 flex-1">
              {[
                { label: 'Gross Monthly Salary', value: basicSalary, color: 'slate' },
                { label: 'Tax Deduction (10%)', value: taxDeduction, color: 'red', sign: '-' },
                { label: `Leave Deduction (${leavesTaken} Days)`, value: leaveDeduction, color: 'red', sign: '-' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-7 rounded-[2.5rem] bg-slate-50 border border-slate-100 group hover:border-orange-200 transition-all">
                  <span className="text-sm font-black text-slate-600">{item.label}</span>
                  <span className={`text-2xl font-black ${item.color === 'red' ? 'text-red-600' : 'text-slate-800'}`}>
                    {item.sign || ''}{settings.currency === 'INR' ? '₹' : settings.currency === 'USD' ? '$' : '€'}{item.value.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 p-10 bg-slate-900 rounded-[3rem] text-white flex items-center justify-between shadow-2xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-10 opacity-[0.05] rotate-12 pointer-events-none">
                <FileCheck size={140} />
              </div>
              <div className="z-10">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Net Payable Amount</p>
                <p className="text-4xl font-black tracking-tighter">
                  {settings.currency === 'INR' ? '₹' : settings.currency === 'USD' ? '$' : '€'}{netPay.toLocaleString()}
                </p>
              </div>
              <div className="z-10 text-right">
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-2">Transfer Mode</p>
                <p className="text-xs font-bold text-slate-400">Direct Deposit</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeePayslip;
