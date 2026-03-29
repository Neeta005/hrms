
import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, AlertTriangle, ChevronLeft, ChevronRight, UserCheck, UserX, UserMinus, CheckCircle2 } from 'lucide-react';

interface LeaveRequest {
  id: number;
  name: string;
  type: string;
  days: number;
  avatar: string;
}

const initialRequests: LeaveRequest[] = [
  { id: 1, name: 'Dwight Schrute', type: 'Sick Leave', days: 2, avatar: 'https://picsum.photos/seed/user21/32/32' },
  { id: 2, name: 'Michael Scott', type: 'Annual Leave', days: 5, avatar: 'https://picsum.photos/seed/user22/32/32' },
  { id: 3, name: 'Pam Beesly', type: 'Personal Leave', days: 1, avatar: 'https://picsum.photos/seed/user23/32/32' },
];

const Attendance: React.FC = () => {
  const [requests, setRequests] = useState<LeaveRequest[]>(initialRequests);
  const [approvedCount, setApprovedCount] = useState(0);

  const notify = (message: string, type: 'success' | 'info' = 'success') => {
    window.dispatchEvent(new CustomEvent('nexus-notify', { detail: { message, type } }));
  };

  const handleAction = (id: number, isApprove: boolean) => {
    if (isApprove) {
      setApprovedCount(prev => prev + 1);
      notify(`Leave request approved successfully.`, 'success');
    } else {
      notify(`Leave request rejected.`, 'info');
    }
    setRequests(prev => prev.filter(r => r.id !== id));
  };

  const daysInMonth = 31;
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Attendance Tracker</h2>
          <p className="text-slate-500 font-medium">Monitoring workforce availability and schedules.</p>
        </div>
        <div className="flex gap-2">
          <button data-handled="true" onClick={() => notify('Opening date picker...', 'info')} className="px-4 py-2 bg-white border rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">May 2024</button>
          <button data-handled="true" onClick={() => notify('Exporting May 2024 Attendance Data to CSV...', 'success')} className="gradient-bg text-white px-4 py-2 rounded-xl text-sm font-bold hover:opacity-90 transition-opacity shadow-lg">Export CSV</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl border shadow-sm p-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <CalendarIcon size={18} className="text-indigo-500" />
                May 2024
              </h3>
              <div className="flex gap-2">
                <button data-handled="true" onClick={() => notify('Viewing April 2024...')} className="p-2 hover:bg-slate-50 rounded-lg border text-slate-400"><ChevronLeft size={16} /></button>
                <button data-handled="true" onClick={() => notify('Viewing June 2024...')} className="p-2 hover:bg-slate-50 rounded-lg border text-slate-400"><ChevronRight size={16} /></button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-4 mb-4">
              {weekDays.map(wd => (
                <div key={wd} className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">{wd}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-4">
              <div className="h-24 bg-slate-50/50 rounded-xl border border-dashed border-slate-200 opacity-30"></div>
              {days.map(day => (
                <div 
                  key={day} 
                  onClick={() => notify(`Viewing shift details for May ${day}...`)}
                  className={`h-24 p-2 rounded-xl border flex flex-col justify-between group hover:border-indigo-300 transition-all cursor-pointer relative ${day === 15 ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-slate-100 shadow-sm'}`}
                >
                  <span className={`text-xs font-bold ${day === 15 ? 'text-indigo-600' : 'text-slate-400'}`}>{day}</span>
                  <div className="flex flex-wrap gap-1 mt-auto">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className={`w-1.5 h-1.5 rounded-full ${
                        day % 5 === 0 && i === 3 ? 'bg-amber-400' : 
                        day % 7 === 0 ? 'bg-rose-400' : 'bg-teal-400'
                      }`}></div>
                    ))}
                  </div>
                  {day === 22 && (
                    <div className="absolute top-2 right-2 flex items-center gap-1">
                       <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-2xl border shadow-sm flex items-center gap-4 cursor-pointer hover:bg-teal-50/50 transition-colors" onClick={() => notify('Viewing Present Employees...')}>
               <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center"><UserCheck size={20} /></div>
               <div>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Present</p>
                 <p className="text-xl font-bold text-slate-900">1,152</p>
               </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border shadow-sm flex items-center gap-4 cursor-pointer hover:bg-amber-50/50 transition-colors" onClick={() => notify('Viewing Remote Employees...')}>
               <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center"><UserMinus size={20} /></div>
               <div>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Remote</p>
                 <p className="text-xl font-bold text-slate-900">120</p>
               </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border shadow-sm flex items-center gap-4 cursor-pointer hover:bg-rose-50/50 transition-colors" onClick={() => notify('Viewing Absent Employees...')}>
               <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center"><UserX size={20} /></div>
               <div>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Absent</p>
                 <p className="text-xl font-bold text-slate-900">12</p>
               </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h4 className="font-bold text-slate-900 mb-4 flex items-center justify-between">
              Leave Requests
              <span className="text-[10px] font-black bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">{requests.length}</span>
            </h4>
            <div className="space-y-4">
              {requests.map(req => (
                <div key={req.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-3 animate-in slide-in-from-right-2 duration-300">
                  <div className="flex items-center gap-3 cursor-pointer" onClick={() => notify(`Viewing ${req.name}'s leave history...`)}>
                    <img src={req.avatar} className="w-8 h-8 rounded-lg" alt={req.name} />
                    <div>
                      <p className="text-xs font-bold text-slate-900">{req.name}</p>
                      <p className="text-[10px] text-slate-500 font-medium">{req.type} • {req.days} Days</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      data-handled="true"
                      onClick={() => handleAction(req.id, false)}
                      className="flex-1 py-1.5 bg-white border text-[10px] font-bold text-rose-600 rounded-lg hover:bg-rose-50 transition-all border-rose-100"
                    >
                      Reject
                    </button>
                    <button 
                      data-handled="true"
                      onClick={() => handleAction(req.id, true)}
                      className="flex-1 py-1.5 gradient-bg text-white text-[10px] font-bold rounded-lg hover:opacity-90 transition-all"
                    >
                      Approve
                    </button>
                  </div>
                </div>
              ))}
              {requests.length === 0 && (
                <div className="text-center py-6">
                   <CheckCircle2 size={32} className="text-teal-500 mx-auto mb-2 opacity-50" />
                   <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">All caught up!</p>
                   {approvedCount > 0 && <p className="text-[10px] text-teal-600 mt-1 font-bold">{approvedCount} requests approved in this session</p>}
                </div>
              )}
            </div>
          </div>

          <div className="bg-rose-50 border border-rose-100 p-6 rounded-2xl shadow-sm relative overflow-hidden group">
            <AlertTriangle className="absolute -bottom-2 -right-2 text-rose-200 opacity-50 group-hover:scale-110 transition-transform duration-500" size={80} />
            <h4 className="text-rose-700 font-bold mb-4 flex items-center gap-2">
              <AlertTriangle size={18} />
              Anomaly Alert
            </h4>
            <p className="text-xs text-rose-600 leading-relaxed mb-6">4 members of the Sales team have been irregular. Action recommended.</p>
            <button data-handled="true" onClick={() => notify('Sending critical attendance notification to Department Head...', 'success')} className="w-full py-2 bg-rose-600 text-white rounded-xl text-xs font-bold hover:bg-rose-700 transition-all shadow-lg shadow-rose-200">
              Notify Managers
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
