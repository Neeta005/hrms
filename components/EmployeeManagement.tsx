
import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  Mail, 
  Phone, 
  Eye,
  Edit,
  Trash2,
  ArrowLeft,
  Calendar,
  MapPin,
  ShieldCheck,
  TrendingUp,
  FileText,
  X
} from 'lucide-react';
import { EmployeeStatus } from '../types';

const initialEmployees = [
  { id: 'EMP001', name: 'Sarah Wilson', role: 'Sr. Product Designer', department: 'Design', status: EmployeeStatus.ACTIVE, email: 'sarah.w@nexus.com', avatar: 'https://picsum.photos/seed/sarah/100/100', phone: '+1 234 567 890', location: 'San Francisco, CA' },
  { id: 'EMP002', name: 'James Roddy', role: 'Full Stack Engineer', department: 'Engineering', status: EmployeeStatus.ACTIVE, email: 'james.r@nexus.com', avatar: 'https://picsum.photos/seed/james/100/100', phone: '+1 234 567 891', location: 'Austin, TX' },
  { id: 'EMP003', name: 'Lia Zhang', role: 'HR Specialist', department: 'Human Resources', status: EmployeeStatus.PROBATION, email: 'Direct deposit', avatar: 'https://picsum.photos/seed/lia/100/100', phone: '+1 234 567 892', location: 'Seattle, WA' },
  { id: 'EMP004', name: 'Michael Scott', role: 'Regional Manager', department: 'Sales', status: EmployeeStatus.ON_LEAVE, email: 'michael.s@nexus.com', avatar: 'https://picsum.photos/seed/michael/100/100', phone: '+1 234 567 893', location: 'Scranton, PA' },
  { id: 'EMP005', name: 'Pam Beesly', role: 'Office Administrator', department: 'Operations', status: EmployeeStatus.ACTIVE, email: 'pam.b@nexus.com', avatar: 'https://picsum.photos/seed/pam/100/100', phone: '+1 234 567 894', location: 'Scranton, PA' },
  { id: 'EMP006', name: 'Dwight Schrute', role: 'Sales Lead', department: 'Sales', status: EmployeeStatus.ACTIVE, email: 'dwight.s@nexus.com', avatar: 'https://picsum.photos/seed/dwight/100/100', phone: '+1 234 567 895', location: 'Scranton, PA' },
];

const EmployeeManagement: React.FC = () => {
  const [employees, setEmployees] = useState(initialEmployees);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDept, setActiveDept] = useState('All');
  const [isAddDrawerOpen, setIsAddDrawerOpen] = useState(false);
  const [activeDetailTab, setActiveDetailTab] = useState('Overview');

  const selectedEmployee = employees.find(e => e.id === selectedEmployeeId);
  const departments = ['All', 'Design', 'Engineering', 'Human Resources', 'Sales', 'Operations'];

  // FIX: Define filteredEmployees based on active department and search term
  const filteredEmployees = employees.filter(emp => {
    const matchesDept = activeDept === 'All' || emp.department === activeDept;
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (emp.email && emp.email.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  const notify = (message: string, type: 'success' | 'info' = 'success') => {
    window.dispatchEvent(new CustomEvent('nexus-notify', { detail: { message, type } }));
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete employee record? This action cannot be undone.')) {
      setEmployees(prev => prev.filter(e => e.id !== id));
      if (selectedEmployeeId === id) setSelectedEmployeeId(null);
      notify('Employee record successfully deleted.', 'success');
    }
  };

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    const newEmp = {
      id: `EMP${Math.floor(100 + Math.random() * 900)}`,
      name: 'New Employee',
      role: 'Junior Associate',
      department: 'Operations',
      status: EmployeeStatus.PROBATION,
      email: 'new.emp@nexus.com',
      avatar: `https://picsum.photos/seed/${Math.random()}/100/100`,
      phone: '+1 000 000 000',
      location: 'Remote'
    };
    setEmployees([newEmp, ...employees]);
    setIsAddDrawerOpen(false);
    notify('New employee onboarded successfully!', 'success');
  };

  if (selectedEmployee) {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
        <button 
          data-handled="true"
          onClick={() => setSelectedEmployeeId(null)}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold text-sm transition-colors group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to Directory
        </button>

        <div className="bg-white rounded-3xl border shadow-xl overflow-hidden">
          <div className="h-40 gradient-bg relative">
            <div className="absolute top-4 right-4 flex gap-2">
               <button data-handled="true" onClick={() => notify(`Opening editor for ${selectedEmployee.name}...`)} className="bg-white/20 hover:bg-white/30 backdrop-blur-md p-2 rounded-lg text-white transition-colors border border-white/10"><Edit size={18}/></button>
               <button data-handled="true" onClick={() => handleDelete(selectedEmployee.id)} className="bg-rose-500/80 hover:bg-rose-500 backdrop-blur-md p-2 rounded-lg text-white transition-colors"><Trash2 size={18}/></button>
            </div>
          </div>
          <div className="px-8 pb-8">
            <div className="relative -mt-16 flex flex-col sm:flex-row items-end gap-6 mb-8">
              <img 
                src={selectedEmployee.avatar} 
                className="w-36 h-36 rounded-3xl border-4 border-white shadow-2xl object-cover ring-4 ring-indigo-50" 
                alt={selectedEmployee.name}
              />
              <div className="flex-1 pb-4">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h2 className="text-3xl font-extrabold text-slate-900">{selectedEmployee.name}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-indigo-600 font-bold text-lg">{selectedEmployee.role}</span>
                      <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                      <span className="text-slate-500 font-medium">{selectedEmployee.department}</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button data-handled="true" onClick={() => notify(`Opening mail client for ${selectedEmployee.email}...`)} className="px-5 py-2.5 bg-indigo-50 text-indigo-600 rounded-xl text-sm font-bold border border-indigo-100 hover:bg-indigo-100 transition-all flex items-center gap-2">
                       <Mail size={16}/> Email
                    </button>
                    <button data-handled="true" onClick={() => notify('Fetching action menu...', 'info')} className="px-5 py-2.5 gradient-bg text-white rounded-xl text-sm font-bold shadow-lg hover:shadow-indigo-200 transition-all">Actions</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="space-y-6">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                  <h4 className="font-bold text-slate-900 flex items-center gap-2 text-xs uppercase tracking-widest">
                    <ShieldCheck size={16} className="text-teal-600" />
                    Verified Personal Data
                  </h4>
                  <div className="space-y-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Work Email</span>
                      <span className="text-sm font-semibold text-slate-700">{selectedEmployee.email}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Phone</span>
                      <span className="text-sm font-semibold text-slate-700">{(selectedEmployee as any).phone}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Work Location</span>
                      <span className="text-sm font-semibold text-slate-700 flex items-center gap-1"><MapPin size={14}/> {(selectedEmployee as any).location}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                 <div className="bg-white border rounded-3xl overflow-hidden shadow-sm">
                    <div className="flex border-b bg-slate-50/50">
                      {['Overview', 'Performance', 'Documents', 'Payroll History'].map((tab) => (
                        <button 
                          key={tab} 
                          onClick={() => setActiveDetailTab(tab)}
                          className={`px-8 py-4 text-sm font-bold transition-all relative ${
                            activeDetailTab === tab 
                              ? 'text-indigo-600' 
                              : 'text-slate-400 hover:text-slate-600'
                          }`}
                        >
                          {tab}
                          {activeDetailTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 gradient-bg"></div>}
                        </button>
                      ))}
                    </div>
                    <div className="p-8">
                       {activeDetailTab === 'Overview' && (
                         <div className="space-y-8 animate-in fade-in duration-300">
                           <div className="grid grid-cols-2 gap-6">
                             <div className="p-5 border rounded-2xl bg-teal-50/30 border-teal-100 flex items-center gap-4 cursor-pointer hover:bg-teal-50 transition-colors" onClick={() => notify(`Viewing full performance history for ${selectedEmployee.name}...`)}>
                               <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center text-white"><TrendingUp size={24}/></div>
                               <div>
                                 <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest">Performance Score</p>
                                 <p className="text-2xl font-black text-slate-900">9.4</p>
                               </div>
                             </div>
                             <div className="p-5 border rounded-2xl bg-indigo-50/30 border-indigo-100 flex items-center gap-4 cursor-pointer hover:bg-indigo-50 transition-colors" onClick={() => notify(`Viewing attendance logs for ${selectedEmployee.name}...`)}>
                               <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center text-white"><Calendar size={24}/></div>
                               <div>
                                 <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Attendance Rate</p>
                                 <p className="text-2xl font-black text-slate-900">98.2%</p>
                               </div>
                             </div>
                           </div>

                           <div className="space-y-4">
                              <h4 className="font-bold text-slate-900">Work Timeline</h4>
                              <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
                                {[
                                  { label: 'Completed "Cloud Security" Cert', time: 'Yesterday', color: 'bg-teal-500' },
                                  { label: 'Annual Salary Review Approved', time: '2 weeks ago', color: 'bg-indigo-500' },
                                  { label: 'Joined Nexus Technology Group', time: 'Jan 12, 2022', color: 'bg-amber-500' }
                                ].map((act, i) => (
                                  <div key={i} className="flex gap-6 relative group cursor-pointer" onClick={() => notify(`Timeline Event: ${act.label}`)}>
                                    <div className={`w-6 h-6 rounded-full border-4 border-white ${act.color} flex items-center justify-center shrink-0 z-10 shadow-sm group-hover:scale-125 transition-transform`}></div>
                                    <div>
                                      <p className="text-sm font-bold text-slate-800">{act.label}</p>
                                      <p className="text-xs text-slate-400 font-medium">{act.time}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                           </div>
                         </div>
                       )}

                       {activeDetailTab !== 'Overview' && (
                         <div className="py-20 text-center space-y-4 animate-in fade-in duration-300">
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mx-auto">
                              <FileText size={32}/>
                            </div>
                            <h4 className="font-bold text-slate-900">{activeDetailTab} is synced!</h4>
                            <p className="text-sm text-slate-500 max-w-xs mx-auto">This data is managed in the central ledger. Contact system admin for edit permissions.</p>
                            <button data-handled="true" onClick={() => notify('Access request sent to IT Department.', 'success')} className="px-6 py-2 border rounded-xl text-xs font-bold text-indigo-600 hover:bg-indigo-50 transition-colors">Request Access</button>
                         </div>
                       )}
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Employee Directory</h2>
          <p className="text-slate-500 font-medium flex items-center gap-2">
            Managing <span className="text-indigo-600 font-black">{employees.length}</span> active workforce members.
          </p>
        </div>
        <button 
          data-handled="true"
          onClick={() => setIsAddDrawerOpen(true)}
          className="flex items-center gap-2 px-6 py-3 gradient-bg text-white rounded-2xl text-sm font-bold shadow-xl hover:opacity-90 transition-all self-start sm:self-auto"
        >
          <Plus size={20} />
          Onboard Employee
        </button>
      </div>

      <div className="bg-white p-5 rounded-3xl border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {departments.map(dept => (
            <button
              key={dept}
              onClick={() => {
                setActiveDept(dept);
                notify(`Viewing ${dept} department workforce.`);
              }}
              className={`px-5 py-2 rounded-full text-xs font-bold border transition-all ${
                activeDept === dept 
                  ? 'bg-slate-900 text-white border-slate-900 shadow-lg scale-105' 
                  : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-400 hover:text-indigo-600'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Filter by name, ID, or email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-4 focus:ring-indigo-500/10 outline-none w-full sm:w-80 transition-all"
            />
          </div>
          <button data-handled="true" onClick={() => notify('Opening advanced filters...', 'info')} className="p-2.5 border rounded-2xl hover:bg-slate-50 text-slate-500 transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/80 border-b">
                <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Employee</th>
                <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Department & Role</th>
                <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/50 transition-all group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <img src={emp.avatar} alt={emp.name} className="w-12 h-12 rounded-2xl object-cover shadow-sm ring-2 ring-white group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-sm font-bold text-slate-900">{emp.name}</p>
                        <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{emp.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-sm font-bold text-slate-800">{emp.role}</p>
                    <p className="text-xs text-slate-400 font-medium">{emp.department}</p>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm ${
                      emp.status === EmployeeStatus.ACTIVE 
                        ? 'bg-teal-50 text-teal-600 border-teal-100' 
                        : emp.status === EmployeeStatus.ON_LEAVE
                        ? 'bg-amber-50 text-amber-600 border-amber-100'
                        : 'bg-indigo-50 text-indigo-600 border-indigo-100'
                    }`}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0 transition-transform">
                      <button 
                        data-handled="true"
                        onClick={() => setSelectedEmployeeId(emp.id)}
                        className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-indigo-600 hover:border-indigo-100 hover:shadow-md transition-all">
                        <Eye size={18} />
                      </button>
                      <button data-handled="true" onClick={() => notify(`Opening quick edit for ${emp.name}...`)} className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-emerald-600 hover:border-emerald-100 hover:shadow-md transition-all">
                        <Edit size={18} />
                      </button>
                      <button 
                        data-handled="true"
                        onClick={() => handleDelete(emp.id)}
                        className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-rose-600 hover:border-rose-100 hover:shadow-md transition-all">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredEmployees.length === 0 && (
            <div className="py-24 text-center">
               <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Search size={40} className="text-slate-200"/>
               </div>
               <h4 className="font-bold text-slate-900">No match found</h4>
               <p className="text-sm text-slate-400 max-w-xs mx-auto mt-1">Try adjusting your filters or search terms.</p>
               <button data-handled="true" onClick={() => {setSearchTerm(''); setActiveDept('All');}} className="mt-6 text-indigo-600 font-bold hover:underline">Clear all filters</button>
            </div>
          )}
        </div>
      </div>

      {/* Add Employee Slider */}
      {isAddDrawerOpen && (
        <div className="fixed inset-0 z-[160] flex justify-end">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setIsAddDrawerOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl animate-in slide-in-from-right duration-300 overflow-y-auto">
            <div className="p-8 gradient-bg text-white flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-black">Onboarding</h3>
                <p className="text-indigo-100 text-xs font-bold uppercase tracking-widest">New Workforce Entry</p>
              </div>
              <button data-handled="true" onClick={() => setIsAddDrawerOpen(false)} className="hover:bg-white/10 p-2 rounded-xl"><X size={24}/></button>
            </div>
            <form onSubmit={handleAddEmployee} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase">Employee Photo</label>
                <div 
                  className="w-full h-32 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-slate-400 bg-slate-50 hover:bg-indigo-50/30 hover:border-indigo-200 transition-all cursor-pointer"
                  onClick={() => notify('Photo uploader opening...', 'info')}
                >
                  <Plus size={32}/>
                  <span className="text-[10px] font-bold mt-2">Upload Profile Image</span>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 uppercase">Full Name</label>
                <input required type="text" className="w-full px-5 py-3.5 bg-slate-50 border rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10" placeholder="e.g. Robert California" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-500 uppercase">Department</label>
                  <select className="w-full px-5 py-3.5 bg-slate-50 border rounded-2xl outline-none">
                    {departments.filter(d => d !== 'All').map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-500 uppercase">Initial Status</label>
                  <select className="w-full px-5 py-3.5 bg-slate-50 border rounded-2xl outline-none">
                    <option>{EmployeeStatus.ACTIVE}</option>
                    <option>{EmployeeStatus.PROBATION}</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 uppercase">Primary Role</label>
                <input required type="text" className="w-full px-5 py-3.5 bg-slate-50 border rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10" placeholder="e.g. Senior Analyst" />
              </div>
              <div className="pt-6">
                <button data-handled="true" type="submit" className="w-full py-5 gradient-bg text-white rounded-3xl font-black shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all">
                  Register Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeManagement;
