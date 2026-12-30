
import React, { useState } from 'react';
import { Calendar as CalendarIcon, User as UserIcon, Wallet, MapPin, Star, FileDown, CheckCircle } from 'lucide-react';
import { Employee, AppSettings } from '../../types';
import { generatePayslip } from '../../utils/pdfGenerator';

interface DashboardProps {
  employee: Employee;
  settings: AppSettings;
  currencySymbol: string;
}

// Mock Data for Holidays
const HOLIDAYS = [
  { day: 25, month: 11, name: 'Christmas Day' },
  { day: 1, month: 0, name: 'New Year' },
  { day: 15, month: 7, name: 'Independence Day' },
  { day: 1, month: 10, name: 'Diwali Break' }
];

const EmployeeDashboard: React.FC<DashboardProps> = ({ employee, settings, currencySymbol }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  // Dynamic Attendance Calculation
  const workingDays = 26;
  const leavesTaken = employee.currentMonthLeaves || 0;
  const attendancePercentage = Math.round(((workingDays - leavesTaken) / workingDays) * 100);

  const handleDownloadPayslip = () => {
    setIsDownloading(true);
    const monthName = today.toLocaleString('default', { month: 'long' });
    setTimeout(() => {
      generatePayslip(employee, settings, monthName);
      setIsDownloading(false);
    }, 1000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Welcome, {employee.fullName.split(' ')[0]}!</h1>
          <p className="text-slate-500 font-medium">Your personal Salario performance dashboard.</p>
        </div>
      </header>

      {/* Profile Card Section */}
      <section className="bg-white p-2 rounded-[3.5rem] shadow-2xl border border-slate-100 max-w-4xl overflow-hidden group">
        <div className="bg-slate-900 rounded-[3rem] p-10 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl pointer-events-none group-hover:bg-orange-500/30 transition-all duration-700" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/20 transition-all duration-700" />
          
          <div className="relative shrink-0">
            <div className="w-44 h-44 rounded-[2.5rem] bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center border-4 border-white/10 shadow-2xl group-hover:rotate-3 transition-transform duration-500">
              <UserIcon size={80} className="text-white opacity-90" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2 rounded-2xl border-4 border-slate-900 shadow-lg">
              <Star size={20} fill="currentColor" />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
              <div>
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4 border border-orange-500/20">
                  {employee.position}
                </div>
                <h2 className="text-4xl font-black text-white tracking-tight">{employee.fullName}</h2>
              </div>
              
              <button 
                onClick={handleDownloadPayslip}
                disabled={isDownloading}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center space-x-3 shadow-xl transition-all active:scale-95 disabled:opacity-70 group/btn"
              >
                {isDownloading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <FileDown size={20} className="group-hover/btn:translate-y-0.5 transition-transform" />
                    <span>Download Payslip</span>
                  </>
                )}
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-4 bg-white/5 p-5 rounded-3xl border border-white/10 backdrop-blur-sm group-hover:bg-white/10 transition-colors">
                <div className="p-3 bg-orange-500/20 text-orange-400 rounded-2xl">
                  <Wallet size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Base Income</p>
                  <p className="text-xl font-black text-white">{currencySymbol}{employee.monthlyIncome.toLocaleString()}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 bg-white/5 p-5 rounded-3xl border border-white/10 backdrop-blur-sm group-hover:bg-white/10 transition-colors">
                <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-2xl">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Location</p>
                  <p className="text-xl font-black text-white">HQ Office</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-10 rounded-[3.5rem] shadow-xl border border-slate-100">
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-2xl font-black text-slate-800 flex items-center">
              <CalendarIcon className="mr-4 text-orange-500" size={32} />
              Office Timeline
            </h3>
            <div className="flex items-center space-x-4">
              <div className="px-5 py-2.5 bg-slate-50 rounded-2xl text-sm font-black text-slate-600 uppercase tracking-widest border border-slate-100">
                {today.toLocaleString('default', { month: 'long' })} {currentYear}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-4 text-center mb-6">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
              <div key={d} className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{d}</div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-4">
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} className="h-16" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const isToday = day === today.getDate();
              const holiday = HOLIDAYS.find(h => h.day === day && h.month === currentMonth);
              
              return (
                <div key={day} className={`
                  h-16 flex flex-col items-center justify-center rounded-3xl relative transition-all group border-2
                  ${isToday ? 'bg-orange-600 text-white shadow-2xl scale-110 z-10 border-orange-400' : 
                    holiday ? 'bg-red-50 text-red-600 border-red-100' : 
                    'bg-slate-50 text-slate-600 border-transparent hover:border-orange-200 hover:bg-white'}
                `}>
                  <span className="text-lg font-black">{day}</span>
                  {holiday && (
                    <>
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-4 py-2 bg-slate-900 text-white text-[10px] rounded-xl opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap z-50 pointer-events-none shadow-2xl font-bold">
                        {holiday.name}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden flex flex-col justify-between h-full min-h-[400px]">
            <div className="absolute top-0 right-0 p-12 opacity-[0.05]">
              <Star size={180} />
            </div>
            <div>
              <div className="bg-orange-500/20 p-4 rounded-2xl w-fit mb-8">
                <Star size={32} className="text-orange-400" />
              </div>
              <h3 className="text-2xl font-black mb-6">Pro Tip</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-10 font-medium">
                Sync your daily logs manually before the 28th to ensure zero-error payslip generation for this billing cycle.
              </p>
            </div>
            
            {/* Redesigned Attendance Bar */}
            <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 backdrop-blur-sm group/bar relative">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Attendance Status</span>
                <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest flex items-center">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2 animate-pulse" />
                  Synced
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden relative">
                  {/* Background Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                  <div 
                    className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                    style={{ width: `${attendancePercentage}%` }}
                  />
                </div>
                <span className="text-sm font-black text-white tabular-nums">{attendancePercentage}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
