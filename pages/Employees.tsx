
import React, { useState, useEffect } from 'react';
import { Plus, Search, Trash2, Pencil, Mail, Briefcase, X, CheckCircle, UserCheck, Fingerprint, CalendarDays, FileDown } from 'lucide-react';
import { Employee, AppSettings } from '../types';
import { generatePayslip } from '../utils/pdfGenerator';

interface EmployeesProps {
  employees: Employee[];
  settings: AppSettings;
  onAdd: (employee: Employee) => void;
  onUpdate: (employee: Employee) => void;
  onDelete: (id: string) => void;
  forceOpenModal?: boolean;
  onModalClose?: () => void;
  currencySymbol?: string;
}

const Employees: React.FC<EmployeesProps> = ({ 
  employees, 
  settings,
  onAdd, 
  onUpdate, 
  onDelete, 
  forceOpenModal, 
  onModalClose, 
  currencySymbol = '₹' 
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showToast, setShowToast] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    position: '',
    monthlyIncome: '',
    dateJoined: new Date().toISOString().split('T')[0],
    status: 'Active' as 'Active' | 'On Leave' | 'Terminated',
    currentMonthLeaves: '0'
  });

  useEffect(() => {
    if (forceOpenModal) {
      setIsModalOpen(true);
      setEditingEmployee(null);
    }
  }, [forceOpenModal]);

  useEffect(() => {
    if (editingEmployee) {
      setFormData({
        fullName: editingEmployee.fullName,
        email: editingEmployee.email,
        position: editingEmployee.position,
        monthlyIncome: editingEmployee.monthlyIncome.toString(),
        dateJoined: editingEmployee.dateJoined,
        status: editingEmployee.status || 'Active',
        currentMonthLeaves: (editingEmployee.currentMonthLeaves || 0).toString()
      });
      setIsModalOpen(true);
    } else {
      setFormData({
        fullName: '',
        email: '',
        position: '',
        monthlyIncome: '',
        dateJoined: new Date().toISOString().split('T')[0],
        status: 'Active',
        currentMonthLeaves: '0'
      });
    }
  }, [editingEmployee]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingEmployee(null);
    if (onModalClose) onModalClose();
  };

  const filteredEmployees = employees.filter(emp => 
    emp.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const generateEmployeeId = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let result = 'EMP-';
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (Number(formData.monthlyIncome) < 0) {
      alert("Salary cannot be negative.");
      return;
    }

    const leavesCount = Number(formData.currentMonthLeaves);
    
    const employeeData: Employee = {
      id: editingEmployee ? editingEmployee.id : generateEmployeeId(),
      fullName: formData.fullName,
      email: formData.email,
      position: formData.position,
      monthlyIncome: Number(formData.monthlyIncome),
      dateJoined: formData.dateJoined,
      status: formData.status as 'Active' | 'On Leave' | 'Terminated',
      currentMonthLeaves: leavesCount,
      attendance: editingEmployee?.attendance ? editingEmployee.attendance : [{
        month: 'Current',
        present: 26 - leavesCount,
        absent: leavesCount,
        totalWorkingDays: 26
      }]
    };

    if (editingEmployee) {
      onUpdate(employeeData);
    } else {
      onAdd(employeeData);
    }

    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    handleCloseModal();
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'On Leave': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Terminated': return 'bg-red-50 text-red-700 border-red-100';
      default: return 'bg-emerald-50 text-emerald-700 border-emerald-100';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">Staff Directory</h1>
          <p className="text-slate-500 text-sm md:text-base">Monitor workforce IDs and leave balances</p>
        </div>
        <button 
          onClick={() => {
            setEditingEmployee(null);
            setIsModalOpen(true);
          }}
          className="flex items-center justify-center space-x-2 bg-emerald-600 text-white px-6 py-3 h-12 md:h-auto rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
        >
          <Plus size={20} />
          <span className="font-semibold whitespace-nowrap">Add New Member</span>
        </button>
      </header>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 md:p-6 border-b border-slate-50">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name, ID or position..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] md:text-xs font-semibold uppercase tracking-wider">
                <th className="px-4 md:px-6 py-4 sticky left-0 bg-slate-50 z-10">Staff Info</th>
                <th className="px-4 md:px-6 py-4">Position</th>
                <th className="px-4 md:px-6 py-4">Monthly Income</th>
                <th className="px-4 md:px-6 py-4">Leave Health</th>
                <th className="px-4 md:px-6 py-4">Status</th>
                <th className="px-4 md:px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredEmployees.map((emp) => {
                const leaveRatio = Math.min(100, ((emp.currentMonthLeaves || 0) / 4) * 100);
                const isCritical = (emp.currentMonthLeaves || 0) > 4;

                return (
                  <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-4 md:px-6 py-4 sticky left-0 bg-white group-hover:bg-slate-50 z-10">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-sm border-2 border-white shadow-sm">
                          {emp.fullName.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{emp.fullName}</p>
                          <div className="flex items-center space-x-1.5 text-slate-400">
                            <Fingerprint size={10} />
                            <p className="text-[10px] font-mono font-bold uppercase">{emp.id}</p>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] md:text-xs font-bold bg-blue-50 text-blue-700 border border-blue-100">
                        {emp.position}
                      </span>
                    </td>
                    <td className="px-4 md:px-6 py-4">
                      <p className="text-sm font-bold text-slate-800">{currencySymbol}{emp.monthlyIncome.toLocaleString()}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4">
                      <div className="flex flex-col space-y-1.5 w-32">
                        <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                          <span>{emp.currentMonthLeaves || 0} Days</span>
                          <span className={isCritical ? 'text-red-500' : 'text-emerald-500'}>
                            {isCritical ? 'Deduct' : 'Safe'}
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-700 ${isCritical ? 'bg-red-500' : 'bg-emerald-500'}`}
                            style={{ width: `${leaveRatio}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusColor(emp.status)}`}>
                        {emp.status || 'Active'}
                      </span>
                    </td>
                    <td className="px-4 md:px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-1">
                        <button 
                          onClick={() => generatePayslip(emp, settings)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Download Payslip"
                        >
                          <FileDown size={18} />
                        </button>
                        <button 
                          onClick={() => setEditingEmployee(emp)}
                          className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                          title="Edit Details"
                        >
                          <Pencil size={18} />
                        </button>
                        <button 
                          onClick={() => onDelete(emp.id)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete Member"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 font-medium">
                    No matching member records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="bg-emerald-600 p-6 text-white flex justify-between items-center sticky top-0 z-10">
              <div>
                <h3 className="text-xl font-bold">{editingEmployee ? 'Update Member' : 'Onboard New Member'}</h3>
                <p className="text-emerald-100 text-sm opacity-90">
                  {editingEmployee ? `Modifying Profile: ${editingEmployee.id}` : 'Generating unique workspace ID...'}
                </p>
              </div>
              <button onClick={handleCloseModal} className="bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Full Name</label>
                    <input
                      required
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                      placeholder="official@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Position</label>
                    <div className="relative">
                      <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5 pointer-events-none" />
                      <select
                        required
                        value={formData.position}
                        onChange={(e) => setFormData({...formData, position: e.target.value})}
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none font-medium cursor-pointer"
                      >
                        <option value="">Select Position</option>
                        <option value="Lead Developer">Lead Developer</option>
                        <option value="Senior Engineer">Senior Engineer</option>
                        <option value="HR Manager">HR Manager</option>
                        <option value="Marketing Lead">Marketing Lead</option>
                        <option value="Designer">Designer</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Monthly Income ({currencySymbol})</label>
                    <input
                      required
                      type="number"
                      value={formData.monthlyIncome}
                      onChange={(e) => setFormData({...formData, monthlyIncome: e.target.value})}
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                  <div className="flex items-center space-x-2 mb-3">
                    <CalendarDays className="text-emerald-600" size={18} />
                    <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Attendance Management</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Leaves Taken (This Month)</label>
                      <input
                        type="number"
                        min="0"
                        max="31"
                        value={formData.currentMonthLeaves}
                        onChange={(e) => setFormData({...formData, currentMonthLeaves: e.target.value})}
                        className="w-full h-11 px-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold text-emerald-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Employment Status</label>
                      <div className="relative">
                        <UserCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4 pointer-events-none" />
                        <select
                          required
                          value={formData.status}
                          onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                          className="w-full h-11 pl-11 pr-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none font-bold text-slate-600 text-sm cursor-pointer"
                        >
                          <option value="Active">Active</option>
                          <option value="On Leave">On Leave</option>
                          <option value="Terminated">Terminated</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Joining Date</label>
                  <input
                    required
                    type="date"
                    value={formData.dateJoined}
                    onChange={(e) => setFormData({...formData, dateJoined: e.target.value})}
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                  />
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 h-12 border border-slate-200 rounded-2xl text-slate-500 font-bold hover:bg-slate-50 transition-colors"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  className="flex-1 h-12 bg-emerald-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-700 shadow-xl shadow-emerald-100 flex items-center justify-center space-x-2 transition-all active:scale-95"
                >
                  <CheckCircle size={20} />
                  <span>{editingEmployee ? 'Confirm Update' : 'Initialize Account'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showToast && (
        <div className="fixed bottom-24 md:bottom-10 left-1/2 -translate-x-1/2 z-[10001] animate-in slide-in-from-bottom-10 fade-in duration-300 w-[90%] md:w-auto">
          <div className="bg-slate-800 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center justify-center space-x-3 border border-slate-700">
            <CheckCircle className="text-emerald-400 shrink-0" size={20} />
            <span className="font-bold text-sm tracking-tight uppercase tracking-wider">
              {editingEmployee ? 'Records Synchronized' : 'Staff Access Granted'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;
