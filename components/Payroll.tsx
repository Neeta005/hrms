
import React, { useState } from 'react';
import { 
  CreditCard, 
  Download, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  PieChart as PieIcon,
  Search,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const payrollData = [
  { name: 'Basic Salary', value: 65, color: '#4f46e5' },
  { name: 'Allowances', value: 15, color: '#0d9488' },
  { name: 'Bonuses', value: 10, color: '#f59e0b' },
  { name: 'Deductions', value: 10, color: '#f43f5e' },
];

const initialEmployees = [
  { name: 'Sarah Wilson', method: 'Direct Deposit', amount: '$8,500', status: 'Paid' },
  { name: 'James Roddy', method: 'Bank Transfer', amount: '$7,200', status: 'Paid' },
  { name: 'Michael Scott', method: 'Check', amount: '$6,800', status: 'Pending' },
  { name: 'Dwight Schrute', method: 'Direct Deposit', amount: '$9,100', status: 'Paid' },
  { name: 'Pam Beesly', method: 'Direct Deposit', amount: '$5,500', status: 'Paid' },
];

const Payroll: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [employees, setEmployees] = useState(initialEmployees);
  const [totalPayout, setTotalPayout] = useState(1452000);
  const [searchTerm, setSearchTerm] = useState('');

  const notify = (message: string, type: 'success' | 'info' = 'success') => {
    window.dispatchEvent(new CustomEvent('nexus-notify', { detail: { message, type } }));
  };

  const runPayroll = () => {
    setIsRunning(true);
    notify('Initializing payroll calculation for current cycle...', 'info');
    // Simulate payroll processing
    setTimeout(() => {
      setEmployees(prev => prev.map(e => ({...e, status: 'Paid'})));
      setTotalPayout(prev => prev + 12500);
      setIsRunning(false);
      notify('Payroll Cycle Completed Successfully! Vouchers sent.', 'success');
    }, 2500);
  };

  const filteredEmployees = employees.filter(e => e.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Payroll Management</h2>
          <p className="text-slate-500 font-medium">Review salary disbursements and financial records.</p>
        </div>
        <div className="flex gap-2">
          <button data-handled="true" onClick={() => notify('Opening date range selector...', 'info')} className="px-4 py-2 bg-white border rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">May 2024</button>
          <button 
            data-handled="true"
            onClick={runPayroll}
            disabled={isRunning}
            className={`flex items-center gap-2 px-6 py-2.5 text-white rounded-xl text-sm font-bold shadow-lg transition-all ${
              isRunning ? 'bg-slate-400 cursor-not-allowed' : 'gradient-bg hover:opacity-90 active:scale-95'
            }`}
          >
            {isRunning ? <RefreshCw size={18} className="animate-spin"/> : <RefreshCw size={18}/>}
            {isRunning ? 'Processing...' : 'Run Payroll Cycle'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center justify-between group hover:border-indigo-200 transition-all cursor-pointer" onClick={() => notify('Viewing Gross Disbursement History...')}>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Total Payout</p>
            <h3 className="text-2xl font-bold text-slate-900">${totalPayout.toLocaleString()}</h3>
            <p className="text-[10px] text-teal-600 font-bold mt-1 flex items-center gap-1">
              <TrendingUp size={12} /> +2.5% vs last month
            </p>
          </div>
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
            <DollarSign size={28} />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center justify-between group hover:border-rose-200 transition-all cursor-pointer" onClick={() => notify('Opening Tax Adjustment Panel...')}>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Tax & Deductions</p>
            <h3 className="text-2xl font-bold text-slate-900">$284,000</h3>
            <p className="text-[10px] text-rose-600 font-bold mt-1 flex items-center gap-1">
              <TrendingDown size={12} /> -1.2% vs last month
            </p>
          </div>
          <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center group-hover:bg-rose-600 group-hover:text-white transition-all">
            <TrendingDown size={28} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center justify-between group hover:border-amber-200 transition-all cursor-pointer" onClick={() => notify('Reviewing Bonus Allocation Targets...')}>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Bonus Distributed</p>
            <h3 className="text-2xl font-bold text-slate-900">$42,500</h3>
            <p className="text-[10px] text-slate-400 font-bold mt-1">128 Employees reached targets</p>
          </div>
          <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-all">
            <CreditCard size={28} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl border shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b flex items-center justify-between bg-slate-50/30">
            <h4 className="font-bold text-slate-900">May Salary Ledger</h4>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input 
                type="text" 
                placeholder="Search employee..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 bg-white border rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500/20" 
              />
            </div>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50 border-b">
                  <th className="px-8 py-5 font-black text-slate-400 text-[10px] uppercase tracking-widest">Employee</th>
                  <th className="px-8 py-5 font-black text-slate-400 text-[10px] uppercase tracking-widest">Method</th>
                  <th className="px-8 py-5 font-black text-slate-400 text-[10px] uppercase tracking-widest">Gross</th>
                  <th className="px-8 py-5 font-black text-slate-400 text-[10px] uppercase tracking-widest">Status</th>
                  <th className="px-8 py-5"></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredEmployees.map((item, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5">
                       <div className="flex items-center gap-3">
                         <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-[10px] font-black text-indigo-600 uppercase border border-indigo-100">{item.name[0]}{item.name.split(' ')[1][0]}</div>
                         <p className="font-bold text-slate-900">{item.name}</p>
                       </div>
                    </td>
                    <td className="px-8 py-5 text-slate-500 font-medium">{item.method}</td>
                    <td className="px-8 py-5 font-black text-slate-900">{item.amount}</td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm flex items-center gap-1.5 w-fit ${
                        item.status === 'Paid' 
                          ? 'bg-teal-50 text-teal-600 border-teal-100' 
                          : 'bg-amber-50 text-amber-600 border-amber-100'
                      }`}>
                        {item.status === 'Paid' && <CheckCircle2 size={12}/>}
                        {item.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button 
                        data-handled="true"
                        onClick={() => notify(`Downloading payslip voucher for ${item.name}...`, 'success')}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                      >
                        <Download size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border shadow-sm">
            <h4 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
              <PieIcon size={18} className="text-indigo-500" />
              Allocation Detail
            </h4>
            <div className="h-[250px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={payrollData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    onClick={(data) => notify(`Detailed breakdown of ${data.name}...`)}
                  >
                    {payrollData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} className="cursor-pointer" />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Global</p>
                <p className="text-2xl font-black text-slate-900">Nexus</p>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {payrollData.map(item => (
                <div key={item.name} className="flex items-center justify-between cursor-pointer group" onClick={() => notify(`Viewing ${item.name} records...`)}>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                    <span className="text-xs font-bold text-slate-600 group-hover:text-indigo-600 transition-colors">{item.name}</span>
                  </div>
                  <span className="text-xs font-black text-slate-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payroll;
