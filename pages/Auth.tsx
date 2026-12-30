
import React, { useState } from 'react';
import { Wallet, Mail, Lock, User, ArrowRight, AlertCircle, Fingerprint, KeyRound } from 'lucide-react';
import { User as UserType, Employee } from '../types';

interface AuthProps {
  mode: 'admin' | 'employee';
  employees: Employee[];
  onLogin: (user: UserType | Employee) => void;
  onBack: () => void;
}

const Auth: React.FC<AuthProps> = ({ mode, employees, onLogin, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    username: '',
    email: '', // Used for admin email or employee ID
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Only require password matching for Admin Signup
    const isSignup = mode === 'admin' && !isLogin;
    if (isSignup && formData.password !== formData.confirmPassword) {
      setError('Passwords must match to create an account.');
      return;
    }

    setError('');
    setLoading(true);

    // Artificial delay for UX "Verifying..." feel
    setTimeout(() => {
      if (mode === 'admin') {
        const storedUsers: UserType[] = JSON.parse(localStorage.getItem('admin_users') || '[]');
        
        if (isLogin) {
          // Admin Login Logic
          const user = storedUsers.find(u => u.email === formData.email.trim() && u.password === formData.password);
          if (user) {
            onLogin({ ...user, role: 'admin' });
          } else {
            setError('Invalid Admin credentials. Please check your email and password.');
            setLoading(false);
          }
        } else {
          // Admin Signup Logic
          if (storedUsers.some(u => u.email === formData.email.trim())) {
            setError('This email is already registered as an admin.');
            setLoading(false);
            return;
          }

          const newUser: UserType = {
            id: `ADM-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
            username: formData.username,
            email: formData.email.trim(),
            password: formData.password,
            role: 'admin'
          };

          storedUsers.push(newUser);
          localStorage.setItem('admin_users', JSON.stringify(storedUsers));
          onLogin(newUser);
        }
      } else {
        // Employee Portal Login Logic
        const inputId = formData.email.trim().toUpperCase();
        
        // Find employee by ID (Case-Insensitive)
        const emp = employees.find(e => e.id.toUpperCase() === inputId);
        
        if (emp) {
          // Check password: Default to 'password123' if not explicitly set in the employee record
          const storedPassword = emp.password || 'password123';
          
          if (storedPassword === formData.password) {
            onLogin({ ...emp, role: 'employee' });
          } else {
            setError('Incorrect password for this Employee ID.');
            setLoading(false);
          }
        } else {
          setError(`Employee ID "${inputId}" not found in our records.`);
          setLoading(false);
        }
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px]">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden relative">
        <button 
          onClick={onBack}
          className="absolute top-8 left-8 text-slate-400 hover:text-slate-600 font-bold text-sm transition-colors"
        >
          ← Back
        </button>

        <div className="p-8 md:p-12">
          <div className="flex justify-center mb-8">
            <div className={`p-4 rounded-3xl ${mode === 'admin' ? 'bg-emerald-600 shadow-emerald-100' : 'bg-orange-500 shadow-orange-100'} shadow-xl`}>
              {mode === 'admin' ? <Fingerprint size={32} className="text-white" /> : <KeyRound size={32} className="text-white" />}
            </div>
          </div>

          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">
              {mode === 'admin' ? (isLogin ? 'Admin Access' : 'Admin Sign-Up') : 'Employee Portal'}
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              {mode === 'admin' 
                ? (isLogin ? 'Manage your organization’s payroll' : 'Create your administrative account')
                : 'Enter your ID and password to access payslips'}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start space-x-3 text-red-600 animate-in fade-in slide-in-from-top-2">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <p className="text-xs font-bold leading-relaxed">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'admin' && !isLogin && (
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                <input
                  required
                  type="text"
                  placeholder="Your Full Name"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium"
                  value={formData.username}
                  onChange={e => setFormData({ ...formData, username: e.target.value })}
                />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
              <input
                required
                type={mode === 'admin' ? "email" : "text"}
                placeholder={mode === 'admin' ? "Email Address" : "Unique Employee ID (e.g. EMP-001)"}
                className={`w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 transition-all font-medium ${mode === 'admin' ? 'focus:ring-emerald-500' : 'focus:ring-orange-500'}`}
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
              <input
                required
                type="password"
                placeholder="Password"
                className={`w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 transition-all font-medium ${mode === 'admin' ? 'focus:ring-emerald-500' : 'focus:ring-orange-500'}`}
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            {/* Confirm Password ONLY for Admin Signup */}
            {mode === 'admin' && !isLogin && (
              <div className="relative animate-in slide-in-from-top-2">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                <input
                  required
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium"
                  value={formData.confirmPassword}
                  onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 ${mode === 'admin' ? 'bg-emerald-600 shadow-emerald-100' : 'bg-orange-500 shadow-orange-100'} text-white rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center space-x-2 shadow-xl hover:opacity-90 transition-all disabled:opacity-50 active:scale-95`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>{isLogin ? 'Secure Access' : 'Create Admin Account'}</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {mode === 'admin' && (
            <p className="mt-8 text-center text-sm text-slate-400 font-bold">
              {isLogin ? "Don't have an admin account?" : "Already have an account?"}{' '}
              <button 
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                }}
                className="text-emerald-600 hover:underline"
              >
                {isLogin ? 'Sign Up' : 'Log In'}
              </button>
            </p>
          )}

          {mode === 'employee' && (
            <div className="mt-8 p-4 bg-orange-50/50 rounded-2xl border border-orange-100">
              <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest mb-1">Access Protocol</p>
              <p className="text-xs text-orange-800 font-medium leading-relaxed">
                Log in with your unique ID provided by HR. Default password is <strong>password123</strong> unless changed.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
