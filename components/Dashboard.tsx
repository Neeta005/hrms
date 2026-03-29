
import React, { useState } from 'react';
import { 
  Users, 
  Calendar, 
  Clock, 
  MoreHorizontal,
  Target,
  Zap,
  TrendingUp,
  AlertTriangle,
  Sparkles,
  Download,
  Plus
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const stats = [
  { label: 'Total Employees', value: '1,284', change: '+12%', icon: <Users size={20} />, color: 'bg-indigo-500' },
  { label: 'Present Today', value: '1,152', change: '92%', icon: <Calendar size={20} />, color: 'bg-teal-500' },
  { label: 'On Leave', value: '32', change: '-4%', icon: <Clock size={20} />, color: 'bg-amber-500' },
  { label: 'Open Positions', value: '24', change: '+8%', icon: <Target size={20} />, color: 'bg-fuchsia-500' },
];

const attendanceData = [
  { name: 'Mon', present: 1100, leave: 40 },
  { name: 'Tue', present: 1150, leave: 32 },
  { name: 'Wed', present: 1120, leave: 38 },
  { name: 'Thu', present: 1180, leave: 28 },
  { name: 'Fri', present: 1050, leave: 55 },
  { name: 'Sat', present: 400, leave: 10 },
  { name: 'Sun', present: 380, leave: 12 },
];

const deptData = [
  { name: 'Eng', count: 420 },
  { name: 'Sales', count: 280 },
  { name: 'Design', count: 150 },
  { name: 'HR', count: 80 },
  { name: 'Mkt', count: 200 },
];

const distributionData = [
  { name: 'Full-time', value: 850, color: '#4f46e5' },
  { name: 'Contract', value: 250, color: '#0d9488' },
  { name: 'Intern', value: 184, color: '#f59e0b' },
];

const aiInsights = [
  { title: 'Attrition Risk Score', value: 'Low (12%)', trend: 'down', text: 'Down from 15% last month. Retention strategies are working well.', color: 'text-teal-600', icon: <TrendingUp size={16} /> },
  { title: 'Employee Engagement', value: '8.4/10', trend: 'up', text: 'Recent feedback shows a 0.5 increase after the wellness program.', color: 'text-indigo-600', icon: <Zap size={16} /> },
  { title: 'Attendance Anomaly', value: 'Alert', trend: 'neutral', text: '3 members of the Sales team missed check-ins yesterday.', color: 'text-amber-600', icon: <AlertTriangle size={16} /> },
];

const Dashboard: React.FC = () => {
  const [isExporting, setIsExporting] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const notify = (message: string, type: 'success' | 'info' = 'success') => {
    window.dispatchEvent(new CustomEvent('nexus-notify', { detail: { message, type } }));
  };

  const handleExport = () => {
    setIsExporting(true);
    notify('Preparing system data for export...', 'info');
    setTimeout(() => {
      setIsExporting(false);
      notify('Dashboard report exported successfully as PDF.', 'success');
    }, 1500);
  };

  const handleAddQuick = () => {
    setIsAdding(true);
    notify('Opening quick onboarding module...', 'info');
    setTimeout(() => {
      setIsAdding(false);
      notify('Onboarding wizard initialized. Please proceed to Employees tab.', 'success');
    }, 800);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">SaaS HR Dashboard</h2>
          <p className="text-slate-500 font-medium">Welcome back, Alex. Here's what's happening today.</p>
        </div>
        <div className="flex gap-2">
          <button 
            data-handled="true"
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-2 px-4 py-2 bg-white border rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all disabled:opacity-50 shadow-sm"
          >
            <Download size={16} className={isExporting ? 'animate-bounce' : ''} />
            {isExporting ? 'Exporting...' : 'Export Report'}
          </button>
          <button 
            data-handled="true"
            onClick={handleAddQuick}
            disabled={isAdding}
            className="flex items-center gap-2 px-4 py-2 gradient-bg text-white rounded-xl text-sm font-bold hover:opacity-90 transition-opacity shadow-lg disabled:opacity-50"
          >
            <Plus size={16} />
            {isAdding ? 'Loading...' : 'Add New Employee'}
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div 
            key={i} 
            className="bg-white p-6 rounded-2xl border hover:shadow-lg transition-all duration-300 group cursor-pointer"
            onClick={() => notify(`Fetching detailed workforce analytics for ${stat.label}...`, 'info')}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                {stat.icon}
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-teal-50 text-teal-600' : stat.change.startsWith('-') ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-600'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="font-bold text-slate-900">Attendance Trend</h4>
                <p className="text-sm text-slate-500">Weekly tracking of employee attendance</p>
              </div>
              <button 
                data-handled="true" 
                onClick={() => notify('Fetching chart settings and configuration...', 'info')}
                className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors"
              >
                <MoreHorizontal size={20} />
              </button>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={attendanceData}>
                  <defs>
                    <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                  <Tooltip 
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="present" 
                    stroke="#4f46e5" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#colorPresent)"
                    onClick={(data) => notify(`Attendance details for ${data.name}: ${data.present} present.`, 'info')}
                    style={{ cursor: 'pointer' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <h4 className="font-bold text-slate-900 mb-4">Department Headcount</h4>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={deptData}>
                    <Bar 
                      dataKey="count" 
                      fill="#0d9488" 
                      radius={[4, 4, 0, 0]}
                      onClick={(data) => notify(`Filtering dashboard for ${data.name} department...`, 'success')}
                      style={{ cursor: 'pointer' }}
                    />
                    <XAxis dataKey="name" hide />
                    <Tooltip cursor={{fill: 'transparent'}} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {deptData.map(d => (
                  <span 
                    key={d.name} 
                    className="px-2 py-1 bg-slate-50 text-[10px] font-bold text-slate-600 rounded-md border cursor-pointer hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                    onClick={() => notify(`Detailed view: ${d.name} department has ${d.count} members.`, 'info')}
                  >
                    {d.name}: {d.count}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <h4 className="font-bold text-slate-900 mb-4">Employee Distribution</h4>
              <div className="h-[200px] relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={distributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      onClick={(data) => notify(`Opening distribution details for ${data.name} workforce...`, 'info')}
                    >
                      {distributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} className="cursor-pointer" />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-center">
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Total</p>
                    <p className="text-xl font-bold text-slate-900">1,284</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-900 to-indigo-950 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
            <Sparkles className="absolute top-4 right-4 text-indigo-400 opacity-50" size={40} />
            <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-teal-400" />
              AI HR Insights
            </h4>
            <div className="space-y-4">
              {aiInsights.map((insight, i) => (
                <div 
                  key={i} 
                  className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10 group hover:bg-white/20 transition-all cursor-pointer"
                  onClick={() => notify(`Drilling down into AI Insight: ${insight.title}...`, 'info')}
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs text-indigo-200 font-bold uppercase tracking-wider">{insight.title}</p>
                    <div className={`${insight.trend === 'up' ? 'text-teal-400' : insight.trend === 'down' ? 'text-indigo-400' : 'text-slate-400'}`}>
                      {insight.icon}
                    </div>
                  </div>
                  <p className="text-lg font-bold mb-1">{insight.value}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{insight.text}</p>
                </div>
              ))}
            </div>
            <button 
              data-handled="true"
              onClick={() => notify('AI Engine successfully generated the Weekly Workforce Report.', 'success')}
              className="w-full mt-6 py-2 bg-indigo-500 text-white rounded-xl text-sm font-bold hover:bg-indigo-400 transition-colors shadow-lg active:scale-95 transition-transform"
            >
              Generate Weekly Report
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-slate-900">Hiring Demand</h4>
              <button 
                data-handled="true" 
                onClick={() => notify('Opening recruitment strategy panel...', 'info')}
                className="text-[10px] font-bold text-indigo-600 hover:underline"
              >
                View Strategy
              </button>
            </div>
            <div className="space-y-4">
              <div 
                className="group cursor-pointer"
                onClick={() => notify('Focusing recruitment efforts on Engineering roles...', 'success')}
              >
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-slate-500 font-medium group-hover:text-slate-900 transition-colors">Engineering</span>
                  <span className="font-bold text-slate-900">+12 Openings</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full w-[80%] transition-all group-hover:bg-indigo-600"></div>
                </div>
              </div>
              <div 
                className="group cursor-pointer"
                onClick={() => notify('Focusing recruitment efforts on Product Design roles...', 'success')}
              >
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-slate-500 font-medium group-hover:text-slate-900 transition-colors">Product Design</span>
                  <span className="font-bold text-slate-900">+4 Openings</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-500 rounded-full w-[40%] transition-all group-hover:bg-teal-600"></div>
                </div>
              </div>
              <p className="text-xs text-slate-400 font-medium mt-4">AI predicts a surge in design hiring for Q3 based on roadmap data.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
