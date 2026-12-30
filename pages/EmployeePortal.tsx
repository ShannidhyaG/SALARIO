import React, { useState } from 'react';
import {
  LayoutDashboard,
  Calendar,
  FileText,
  HelpCircle,
  LogOut,
  Wallet,
  Fingerprint,
  ArrowLeft
} from 'lucide-react';

import { Employee, AppSettings } from '../types';

// ⭐ Sub-pages
import EmployeeDashboard from './employee/Dashboard';
import EmployeeAttendance from './employee/Attendance';
import EmployeePayslip from './employee/Payslip';
import EmployeeHelp from './employee/Help';
import EmployeeLeave from "./employee/Leave";

import ChatAssistant from '../components/ChatAssistant';

interface EmployeePortalProps {
  employee: Employee;
  settings: AppSettings;
  onLogout: () => void;
  currencySymbol: string;
}

const EmployeePortal: React.FC<EmployeePortalProps> = ({
  employee,
  settings,
  onLogout,
  currencySymbol
}) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  /* ⭐ CONTENT SWITCH */
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <EmployeeDashboard employee={employee} settings={settings} currencySymbol={currencySymbol} />;

      case 'attendance':
        return <EmployeeAttendance employee={employee} />;

      case 'payslip':
        return <EmployeePayslip employee={employee} settings={settings} />;

      case 'help':
        return <EmployeeHelp />;

      case 'leave':
        return <EmployeeLeave employee={employee} />;

      default:
        return <EmployeeDashboard employee={employee} settings={settings} currencySymbol={currencySymbol} />;
    }
  };

  return (
    <div className="flex bg-slate-50 min-h-screen">
      {/* ⭐ SIDEBAR */}
      <div className="fixed left-0 top-0 h-screen w-80 bg-white border-r border-slate-100 hidden lg:flex flex-col z-[70] shadow-sm">
        <div className="p-10 pb-0">
          <button
            onClick={onLogout}
            className="flex items-center space-x-2 text-slate-400 hover:text-orange-600 transition-colors mb-10 group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Back to Home</span>
          </button>

          <div className="flex items-center space-x-5 mb-12">
            <div className="bg-orange-600 p-3 rounded-2xl shadow-2xl shadow-orange-100">
              <Wallet className="text-white w-8 h-8" />
            </div>
            <span className="text-3xl font-black text-slate-800 tracking-tighter">SALARIO</span>
          </div>

          {/* ⭐ UPDATED MENU */}
          <nav className="space-y-4">
            {[
              { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
              { id: 'attendance', icon: Calendar, label: 'Attendance' },
              { id: 'leave', icon: Calendar, label: 'Leave' },   // ⭐ ADDED
              { id: 'payslip', icon: FileText, label: 'Pay Slips' },
              { id: 'help', icon: HelpCircle, label: 'Help Desk' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-5 px-8 py-5 rounded-3xl font-black transition-all group
                ${activeTab === item.id
                    ? 'bg-orange-50 text-orange-600 shadow-sm'
                    : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
                  }`}
              >
                <item.icon
                  size={26}
                  className={activeTab === item.id
                    ? 'scale-110 transition-transform'
                    : 'group-hover:scale-110 transition-transform'}
                />
                <span className="text-sm uppercase tracking-widest">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* ⭐ FOOTER */}
        <div className="mt-auto p-12 space-y-6">
          <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl">
            <div className="flex items-center space-x-3 mb-3">
              <Fingerprint className="text-orange-500" size={18} />
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                Employee ID
              </p>
            </div>
            <p className="text-sm font-mono font-bold text-white tracking-widest truncate">
              {employee.id}
            </p>
          </div>

          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-5 px-8 py-5 text-red-500 hover:bg-red-50 rounded-3xl font-black transition-all group"
          >
            <LogOut size={26} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm uppercase tracking-widest">Sign Out</span>
          </button>
        </div>
      </div>

      {/* ⭐ MAIN */}
      <div className="flex-1 lg:ml-80 flex flex-col min-h-screen">
        <main className="flex-1 p-8 md:p-16 max-w-7xl mx-auto w-full">
          {renderContent()}
        </main>
      </div>

      {/* ⭐ CHAT */}
      <ChatAssistant
        user={{ ...employee, role: 'employee' } as any}
        employees={[employee]}
        onOpenAddEmployee={() => {}}
        onNavigate={setActiveTab}
      />
    </div>
  );
};

export default EmployeePortal;