
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import EmployeeManagement from './components/EmployeeManagement';
import Recruitment from './components/Recruitment';
import Attendance from './components/Attendance';
import Performance from './components/Performance';
import Payroll from './components/Payroll';
import DocumentManagement from './components/DocumentManagement';
import Settings from './components/Settings';
import AIAssistant from './components/AIAssistant';
import { CheckCircle2, X, Info } from 'lucide-react';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info'} | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Custom event listener for components to trigger toasts
  useEffect(() => {
    const handleNotify = (e: any) => {
      const { message, type } = e.detail;
      showToast(message, type || 'success');
    };
    window.addEventListener('nexus-notify' as any, handleNotify);
    return () => window.removeEventListener('nexus-notify' as any, handleNotify);
  }, [showToast]);

  // Global simulation for "unhandled" buttons to ensure the UI feels alive
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const button = target.closest('button');
      
      // If it's a button and doesn't seem to have a specific complex logic assigned in the component
      // (Simplified check: if it doesn't have a specific data attribute we'll add to "working" buttons)
      if (button && !button.getAttribute('data-handled')) {
        const label = button.textContent?.trim() || button.getAttribute('title') || 'Action';
        
        // Don't trigger for navigational or toggle buttons already handled
        const ignoreLabels = ['','X', 'Ask HR AI'];
        if (ignoreLabels.includes(label)) return;

        showToast(`Simulation: ${label} executed successfully.`, 'info');
      }
    };
    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, [showToast]);

  return (
    <Router>
      <div className="flex h-screen w-screen overflow-hidden bg-slate-50">
        <Layout 
          isSidebarOpen={isSidebarOpen} 
          setIsSidebarOpen={setIsSidebarOpen} 
          setIsChatOpen={() => setIsChatOpen(true)}
        >
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/employees/*" element={<EmployeeManagement />} />
            <Route path="/recruitment" element={<Recruitment />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/performance" element={<Performance />} />
            <Route path="/payroll" element={<Payroll />} />
            <Route path="/dms" element={<DocumentManagement />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
        
        {/* Toast Notification */}
        {toast && (
          <div className="fixed top-6 right-6 z-[200] animate-in slide-in-from-right-10 duration-300">
             <div className={`flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border backdrop-blur-md ${
               toast.type === 'success' ? 'bg-slate-900 text-white border-white/10' : 'bg-white text-slate-900 border-slate-200'
             }`}>
                {toast.type === 'success' ? (
                  <CheckCircle2 size={20} className="text-teal-400" />
                ) : (
                  <Info size={20} className="text-indigo-600" />
                )}
                <span className="text-sm font-bold">{toast.message}</span>
                <button onClick={() => setToast(null)} className="ml-4 p-1 hover:bg-slate-100/10 rounded-lg">
                  <X size={16} />
                </button>
             </div>
          </div>
        )}

        <AIAssistant isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        
        {/* Floating AI Button */}
        {!isChatOpen && (
          <button 
            data-handled="true"
            onClick={() => setIsChatOpen(true)}
            className="fixed bottom-6 right-6 w-14 h-14 gradient-bg rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all z-50 group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 8-9.04 9.06a2.82 2.82 0 1 0 3.98 3.98L16 12"/><circle cx="17" cy="7" r="5"/></svg>
            <span className="absolute right-16 bg-white text-indigo-600 px-3 py-1 rounded-md text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border">
              Ask HR AI
            </span>
          </button>
        )}
      </div>
    </Router>
  );
};

export default App;
