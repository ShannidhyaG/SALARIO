
import React from 'react';
import { Wallet, ShieldCheck, Users, ArrowRight, UserCircle } from 'lucide-react';

interface HomeProps {
  onStartAdmin: () => void;
  onStartEmployee: () => void;
}

const Home: React.FC<HomeProps> = ({ onStartAdmin, onStartEmployee }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-slate-50 relative overflow-hidden flex flex-col">
      {/* Background Watermark */}
      <div className="absolute -bottom-24 -right-24 select-none pointer-events-none opacity-[0.03] rotate-12">
        <span className="text-[600px] font-black leading-none text-slate-900">₹</span>
      </div>

      {/* Navigation */}
      <nav className="max-w-7xl mx-auto w-full px-6 py-8 flex justify-between items-center relative z-10">
        <div className="flex items-center space-x-3">
          <div className="bg-emerald-600 p-2.5 rounded-2xl shadow-lg shadow-emerald-200">
            <Wallet className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold text-slate-800 tracking-tight">SALARIO</span>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 py-10 md:py-20">
        <div className="max-w-4xl text-center space-y-8">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-100/50 border border-emerald-200 rounded-full text-emerald-700 text-sm font-bold animate-fade-in">
            <span>Welcome to Salario Payroll Ecosystem</span>
          </div>

          <h1 className="text-4xl md:text-7xl font-black text-slate-800 leading-tight tracking-tight">
            Managing Finance <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">
              Has Never Been Easier.
            </span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10 max-w-2xl mx-auto">
            {/* Admin Login Box */}
            <div 
              onClick={onStartAdmin}
              className="group p-8 bg-white border border-slate-100 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer text-left"
            >
              <div className="bg-emerald-100 text-emerald-600 p-4 rounded-2xl w-fit mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Admin Portal</h3>
              <p className="text-slate-500 text-sm mb-6">Manage staff, configure tax rates, and oversee total expenditure.</p>
              <div className="flex items-center text-emerald-600 font-bold">
                <span>Enter Workspace</span>
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>

            {/* Employee Login Box */}
            <div 
              onClick={onStartEmployee}
              className="group p-8 bg-white border border-slate-100 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer text-left"
            >
              <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl w-fit mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <UserCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Employee Portal</h3>
              <p className="text-slate-500 text-sm mb-6">View your attendance, salary breakdowns, and download payslips.</p>
              <div className="flex items-center text-blue-600 font-bold">
                <span>View My Profile</span>
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-12 px-6 text-center opacity-50 text-xs">
        © 2026 Salario AI Payroll. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
