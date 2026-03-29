
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserPlus, 
  CalendarCheck, 
  TrendingUp, 
  CreditCard, 
  FolderOpen, 
  Settings, 
  Bell, 
  Search,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  setIsChatOpen: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, isSidebarOpen, setIsSidebarOpen, setIsChatOpen }) => {
  const location = useLocation();

  const notify = (message: string, type: 'success' | 'info' = 'info') => {
    window.dispatchEvent(new CustomEvent('nexus-notify', { detail: { message, type } }));
  };

  const navItems = [
    { label: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { label: 'Employees', path: '/employees', icon: <Users size={20} /> },
    { label: 'Recruitment', path: '/recruitment', icon: <UserPlus size={20} /> },
    { label: 'Attendance', path: '/attendance', icon: <CalendarCheck size={20} /> },
    { label: 'Performance', path: '/performance', icon: <TrendingUp size={20} /> },
    { label: 'Payroll', path: '/payroll', icon: <CreditCard size={20} /> },
    { label: 'DMS', path: '/dms', icon: <FolderOpen size={20} /> },
    { label: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      notify(`Searching for: "${e.currentTarget.value}"...`);
    }
  };

  return (
    <div className="flex h-full w-full">
      {/* Sidebar */}
      <aside 
        className={`bg-white border-r transition-all duration-300 ease-in-out flex flex-col z-40 ${
          isSidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center shrink-0 cursor-pointer" onClick={() => notify('Nexus HR - Version 2.4.0')}>
            <Sparkles className="text-white" size={18} />
          </div>
          {isSidebarOpen && <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-teal-500">Nexus HR</h1>}
        </div>

        <nav className="flex-1 px-4 space-y-2 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group
                ${isActive 
                  ? 'bg-indigo-50 text-indigo-600 font-medium' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
              `}
            >
              <span className={`shrink-0 ${location.pathname === item.path ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-900'}`}>
                {item.icon}
              </span>
              {isSidebarOpen && <span className="text-sm whitespace-nowrap">{item.label}</span>}
              {!isSidebarOpen && (
                <div className="absolute left-16 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                  {item.label}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t">
          <button 
            data-handled="true"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-slate-50 text-slate-400 transition-colors"
          >
            {isSidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4 flex-1">
            <div className="max-w-md w-full relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                onKeyDown={handleSearch}
                placeholder="Search employees, documents, tasks..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              data-handled="true"
              onClick={setIsChatOpen}
              className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors relative group"
            >
              <Sparkles size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-teal-500 rounded-full"></span>
              <div className="absolute top-full right-0 mt-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                AI Assistant
              </div>
            </button>
            
            <button 
              data-handled="true"
              onClick={() => notify('No new notifications for today.', 'info')}
              className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors relative group"
            >
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full"></span>
              <div className="absolute top-full right-0 mt-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                Notifications
              </div>
            </button>

            <div className="h-8 w-px bg-slate-200 mx-1"></div>

            <div 
              className="flex items-center gap-3 pl-2 cursor-pointer group"
              onClick={() => notify('Opening Profile Settings...', 'info')}
            >
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">Alex Chen</p>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">HR Director</p>
              </div>
              <img 
                src="https://picsum.photos/seed/alex/40/40" 
                className="w-10 h-10 rounded-full border-2 border-white shadow-sm ring-2 ring-transparent group-hover:ring-indigo-100 transition-all"
                alt="Profile"
              />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
