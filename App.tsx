import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import Employees from './pages/Employees';
import Payroll from './pages/Payroll';
import Auth from './pages/Auth';
import Settings from './pages/Settings';
import Home from './pages/Home';
import EmployeePortal from './pages/EmployeePortal';
import ChatAssistant from './components/ChatAssistant';
import LeavePage from './pages/leave/LeavePage';
import AdminAttendanceTracker from './pages/AdminAttendanceTracker';
import AdminLeaveTracker from './pages/AdminLeaveTracker'; // ⭐ NEW

import { User, Employee } from './types';
import { useSettings } from './hooks/useSettings';
import { Menu, Wallet } from 'lucide-react';

const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'EMP-001',
    fullName: 'Sarah Connor',
    email: 'sarah@sky.net',
    position: 'Lead Developer',
    monthlyIncome: 95000,
    dateJoined: '2023-01-15',
    status: 'Active',
    password: 'password123',
    attendance: [{ month: 'Current', present: 21, absent: 5, totalWorkingDays: 26 }],
    currentMonthLeaves: 5
  },
  {
    id: 'EMP-002',
    fullName: 'James Bond',
    email: '007@mi6.gov',
    position: 'Security Specialist',
    monthlyIncome: 72000,
    dateJoined: '2023-03-10',
    status: 'Active',
    password: 'password123',
    attendance: [{ month: 'Current', present: 25, absent: 1, totalWorkingDays: 26 }],
    currentMonthLeaves: 1
  }
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<(User | Employee) & { role?: 'admin' | 'employee' } | null>(null);
  const [authMode, setAuthMode] = useState<'admin' | 'employee' | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddEmployeeModalOpen, setIsAddEmployeeModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { settings, updateSettings, getCurrencySymbol } = useSettings();

  useEffect(() => {
    const session = localStorage.getItem('salario_session');
    const storedEmployees = localStorage.getItem('salario_employees');

    if (session) setCurrentUser(JSON.parse(session));

    if (storedEmployees) {
      setEmployees(JSON.parse(storedEmployees));
    } else {
      setEmployees(INITIAL_EMPLOYEES);
      localStorage.setItem('salario_employees', JSON.stringify(INITIAL_EMPLOYEES));
    }

    setLoading(false);
  }, []);

  const handleLogin = (user: User | Employee) => {
    setCurrentUser(user);
    localStorage.setItem('salario_session', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAuthMode(null);
    localStorage.removeItem('salario_session');
    setActiveTab('dashboard');
  };

  const syncEmployees = (newEmployees: Employee[]) => {
    setEmployees(newEmployees);
    localStorage.setItem('salario_employees', JSON.stringify(newEmployees));
  };

  const addEmployee = (newEmp: Employee) => syncEmployees([newEmp, ...employees]);
  const updateEmployee = (updatedEmp: Employee) =>
    syncEmployees(employees.map(e => e.id === updatedEmp.id ? updatedEmp : e));
  const deleteEmployee = (id: string) =>
    syncEmployees(employees.filter(e => e.id !== id));

  if (loading) return null;

  if (!currentUser) {
    if (authMode) {
      return (
        <Auth
          mode={authMode}
          employees={employees}
          onLogin={handleLogin}
          onBack={() => setAuthMode(null)}
        />
      );
    }
    return (
      <Home
        onStartAdmin={() => setAuthMode('admin')}
        onStartEmployee={() => setAuthMode('employee')}
      />
    );
  }

  if (currentUser.role === 'employee') {
    return (
      <EmployeePortal
        employee={currentUser as Employee}
        settings={settings}
        onLogout={handleLogout}
        currencySymbol={getCurrencySymbol()}
      />
    );
  }

  const renderContent = () => {
    const props = { employees, settings, currencySymbol: getCurrencySymbol() };

    switch (activeTab) {
      case 'dashboard': return <Dashboard {...props} />;
      case 'analytics': return <AnalyticsDashboard user={currentUser as User} {...props} />;

      case 'employees':
        return (
          <Employees
            {...props}
            onAdd={addEmployee}
            onUpdate={updateEmployee}
            onDelete={deleteEmployee}
            forceOpenModal={isAddEmployeeModalOpen}
            onModalClose={() => setIsAddEmployeeModalOpen(false)}
          />
        );

      case 'payroll': return <Payroll {...props} />;
      case 'settings': return <Settings settings={settings} onSave={updateSettings} />;
      case 'leave': return <LeavePage />;

      case 'attendanceTracker':
        return <AdminAttendanceTracker employees={employees} />;

      /* ⭐ NEW */
      case 'leaveTracker':
        return <AdminLeaveTracker employees={employees} />;

      default: return <Dashboard {...props} />;
    }
  };

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        user={currentUser as User}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 sticky top-0 z-50">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-600 p-2 rounded-lg">
              <Wallet className="text-white w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-slate-800 tracking-tight">SALARIO ADMIN</span>
          </div>
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-500">
            <Menu size={24} />
          </button>
        </header>

        <main className="flex-1 lg:ml-64 p-4 md:p-10 max-w-7xl mx-auto w-full">
          {renderContent()}
        </main>
      </div>

      <ChatAssistant
        user={currentUser as User}
        employees={employees}
        onOpenAddEmployee={() => setIsAddEmployeeModalOpen(true)}
        onNavigate={setActiveTab}
      />
    </div>
  );
};

export default App;