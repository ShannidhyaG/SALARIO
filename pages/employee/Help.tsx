
import React, { useState } from 'react';
// Added AnimatePresence import to fix missing component error
import { AnimatePresence } from 'framer-motion';
import { Mail, Phone, User as UserIcon, Send, ShieldAlert, CheckCircle, MapPin, Info, MessageSquare } from 'lucide-react';

const EmployeeHelp: React.FC = () => {
  const [formData, setFormData] = useState({ subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Mock the submission to Admin Workspace
    setTimeout(() => {
      setStatus('sent');
      setFormData({ subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 1800);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-500 pb-20">
      <header>
        <h1 className="text-3xl font-black text-slate-800 tracking-tight">Help & Support Terminal</h1>
        <p className="text-slate-500 font-medium">Get immediate assistance or raise queries to HR.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Requirement 5: Emergency Info Card */}
        <div className="bg-slate-900 p-12 rounded-[4rem] text-white shadow-2xl relative overflow-hidden flex flex-col group">
          <div className="absolute -top-10 -right-10 p-24 opacity-5 rotate-12 transition-transform duration-700 group-hover:rotate-45">
             <ShieldAlert size={340} />
          </div>
          
          <div className="flex items-center space-x-6 mb-16 relative z-10">
            <div className="p-5 bg-orange-500 rounded-3xl shadow-xl shadow-orange-500/20">
              <Info size={36} />
            </div>
            <div>
              <h3 className="text-3xl font-black text-white tracking-tight">Support Vault</h3>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Verified Corporate Contacts</p>
            </div>
          </div>

          <div className="space-y-10 flex-1 relative z-10">
            {[
              { label: 'Emergency Company Number', value: '+1 (800) SAL-EMERG-911', icon: Phone, color: 'orange' },
              { label: 'Official HR Correspondence', value: 'hr-support@salario-corp.com', icon: Mail, color: 'blue' },
              { label: 'Admin Escalation Desk', value: '+1 (555) SAL-ADMIN-007', icon: UserIcon, color: 'emerald' },
            ].map((contact, i) => (
              <div key={i} className="flex items-start space-x-8 p-8 bg-white/5 rounded-[3rem] border border-white/10 group/item hover:bg-white/10 transition-all cursor-default">
                <div className={`p-5 bg-white/10 rounded-2xl group-hover/item:scale-110 transition-all border border-white/10 shadow-2xl`}>
                  <contact.icon size={28} className="text-orange-400" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-3">{contact.label}</p>
                  <p className="font-bold text-xl tracking-tight text-white group-hover/item:text-orange-400 transition-colors">{contact.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-white/10 flex items-center space-x-5 text-slate-500 text-xs relative z-10">
            <MapPin size={22} />
            <span className="font-bold uppercase tracking-[0.2em] leading-relaxed">
              Global Headquarters • level 4, Finance District • Wing B
            </span>
          </div>
        </div>

        {/* Requirement 5: Contact Form */}
        <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-2xl flex flex-col relative overflow-hidden">
          <AnimatePresence>
            {status === 'sent' && (
              <div className="absolute inset-0 bg-white/95 backdrop-blur-xl z-50 flex flex-col items-center justify-center animate-in zoom-in-95 duration-500">
                <div className="bg-emerald-100 p-10 rounded-full mb-8 animate-bounce">
                  <CheckCircle size={80} className="text-emerald-600" />
                </div>
                <h4 className="text-4xl font-black text-slate-800 mb-4 tracking-tighter">Query Dispatched</h4>
                <p className="text-slate-500 font-bold max-w-xs text-center leading-relaxed">
                  Your formal inquiry has been securely sent to HR. A ticket number will be emailed shortly.
                </p>
              </div>
            )}
          </AnimatePresence>

          <div className="flex items-center space-x-5 mb-10">
            <div className="p-4 bg-orange-50 text-orange-600 rounded-2xl">
              <MessageSquare size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">Direct Terminal</h3>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Submit inquiries to higher authorities</p>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-10 flex-1 flex flex-col">
            <div className="space-y-4">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-6">Inquiry Subject</label>
              <input 
                required
                type="text"
                placeholder="e.g. Discrepancy in Leave Balance"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full h-20 px-10 bg-slate-50 border border-slate-200 rounded-[2rem] focus:outline-none focus:ring-4 focus:ring-orange-100 transition-all font-bold text-slate-700 text-lg shadow-inner"
              />
            </div>
            <div className="flex-1 space-y-4">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-6">Detailed Explanation</label>
              <textarea 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="Provide as much detail as possible for faster resolution..."
                className="w-full h-64 p-10 bg-slate-50 border border-slate-200 rounded-[3rem] focus:outline-none focus:ring-4 focus:ring-orange-100 transition-all font-medium text-slate-600 resize-none shadow-inner leading-relaxed"
              />
            </div>
            <button 
              type="submit"
              disabled={status !== 'idle'}
              className="w-full h-20 bg-orange-600 text-white font-black text-sm uppercase tracking-[0.3em] rounded-[2rem] shadow-2xl hover:bg-orange-700 transition-all flex items-center justify-center space-x-5 group active:scale-[0.98] disabled:opacity-50"
            >
              {status === 'sending' ? (
                <div className="w-10 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send size={28} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  <span>Push to Authority</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EmployeeHelp;
