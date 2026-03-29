
import React, { useState } from 'react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import { Sparkles, TrendingUp, Award, Zap, ChevronRight, Star, RefreshCw } from 'lucide-react';

const performanceData = [
  { subject: 'Technical Skill', A: 120, fullMark: 150 },
  { subject: 'Communication', A: 98, fullMark: 150 },
  { subject: 'Punctuality', A: 86, fullMark: 150 },
  { subject: 'Leadership', A: 99, fullMark: 150 },
  { subject: 'Teamwork', A: 85, fullMark: 150 },
  { subject: 'Reliability', A: 65, fullMark: 150 },
];

const Performance: React.FC = () => {
  const [isEvaluating, setIsEvaluating] = useState(false);

  const notify = (message: string, type: 'success' | 'info' = 'success') => {
    window.dispatchEvent(new CustomEvent('nexus-notify', { detail: { message, type } }));
  };

  const handleRunEvaluation = () => {
    setIsEvaluating(true);
    notify('Initializing AI deep-scan of employee engagement and output...', 'info');
    setTimeout(() => {
      setIsEvaluating(false);
      notify('Quarterly evaluation cycle updated for all active employees.', 'success');
    }, 2500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Performance Analytics</h2>
          <p className="text-slate-500 font-medium">AI-driven evaluation and feedback system.</p>
        </div>
        <div className="flex gap-2">
          <button 
            data-handled="true"
            onClick={() => notify('Fetching history for previous review cycles...', 'info')}
            className="px-4 py-2 bg-white border rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            Review Cycle: Q2 2024
          </button>
          <button 
            data-handled="true"
            disabled={isEvaluating}
            onClick={handleRunEvaluation}
            className="flex items-center gap-2 gradient-bg text-white px-4 py-2 rounded-xl text-sm font-bold hover:opacity-90 transition-opacity shadow-lg disabled:opacity-50"
          >
            {isEvaluating ? <RefreshCw size={18} className="animate-spin" /> : <Award size={18} />}
            {isEvaluating ? 'Evaluating...' : 'Run Evaluation'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Main Chart */}
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h4 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Award className="text-indigo-500" size={18} />
              Skill Evaluation Matrix
            </h4>
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={performanceData}>
                  <PolarGrid stroke="#f1f5f9" />
                  <PolarAngleAxis dataKey="subject" tick={{fontSize: 12, fill: '#64748b', fontWeight: '600'}} />
                  <PolarRadiusAxis hide />
                  <Radar
                    name="Performance"
                    dataKey="A"
                    stroke="#4f46e5"
                    strokeWidth={3}
                    fill="#4f46e5"
                    fillOpacity={0.1}
                    onClick={(data) => notify(`Detailed skill breakdown for ${data.payload.subject}...`, 'info')}
                    style={{ cursor: 'pointer' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
            <div className="p-6 border-b flex justify-between items-center">
              <h4 className="font-bold text-slate-900">Recent Peer Feedback</h4>
              <button 
                data-handled="true"
                onClick={() => notify('Opening feedback request portal...', 'info')}
                className="text-xs font-bold text-indigo-600 hover:underline"
              >
                Request New Feedback
              </button>
            </div>
            <div className="divide-y">
              {[1, 2, 3].map(i => (
                <div 
                  key={i} 
                  className="p-4 hover:bg-slate-50/50 transition-colors flex gap-4 cursor-pointer group"
                  onClick={() => notify(`Viewing full collaborator testimony from Collaborator ${i}...`, 'info')}
                >
                  <img src={`https://picsum.photos/seed/peer${i}/40/40`} className="w-10 h-10 rounded-xl group-hover:scale-110 transition-transform" alt="Peer" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Collaborator {i}</p>
                      <span className="text-[10px] text-slate-400 font-medium">2 days ago</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-2">Great work on the latest project sprint. Demonstrated excellent technical leadership and clear communication throughout.</p>
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(5)].map((_, j) => <Star key={j} size={12} className="fill-current" />)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Insight Panel */}
        <div className="space-y-6">
          <div className="gradient-bg p-6 rounded-2xl text-white shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles size={20} className="text-teal-300" />
              <h4 className="font-bold">AI Performance Insight</h4>
            </div>
            <div className="space-y-6">
              <div 
                className="p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl cursor-pointer hover:bg-white/20 transition-all"
                onClick={() => notify('Drilling down into Strength analytics...', 'info')}
              >
                <p className="text-xs text-indigo-100 font-bold uppercase tracking-wider mb-2">Top Strengths</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-teal-500/20 text-teal-300 rounded text-[10px] font-bold border border-teal-500/30 uppercase tracking-widest">Technical Precision</span>
                  <span className="px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded text-[10px] font-bold border border-indigo-500/30 uppercase tracking-widest">Adaptability</span>
                </div>
              </div>
              
              <div 
                className="p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl cursor-pointer hover:bg-white/20 transition-all"
                onClick={() => notify('Opening growth strategy suggestions...', 'info')}
              >
                <p className="text-xs text-indigo-100 font-bold uppercase tracking-wider mb-2">Growth Area</p>
                <p className="text-sm text-slate-200">The model suggests focusing on <span className="text-white font-bold">Public Speaking</span> to match your level of senior leadership potential.</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10">
                 <h5 className="text-sm font-bold flex items-center gap-2">
                   <Zap size={14} className="text-amber-400" />
                   Recommended Actions
                 </h5>
                 <div className="space-y-2">
                   <button 
                    data-handled="true"
                    onClick={() => notify('Successfully enrolled in "Leadership Dynamics 2024"', 'success')}
                    className="w-full text-left p-3 rounded-xl bg-white text-indigo-600 text-xs font-bold flex items-center justify-between hover:bg-slate-50 transition-all group shadow-sm active:scale-95"
                   >
                     Enroll in Leadership Course
                     <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                   </button>
                   <button 
                    data-handled="true"
                    onClick={() => notify('Invitation sent to mentors... Checking availability.', 'info')}
                    className="w-full text-left p-3 rounded-xl bg-indigo-500/50 border border-white/10 text-white text-xs font-bold flex items-center justify-between hover:bg-indigo-500/70 transition-all group shadow-sm active:scale-95"
                   >
                     Schedule Peer Mentoring
                     <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                   </button>
                 </div>
              </div>
            </div>
          </div>

          <div 
            className="bg-white p-6 rounded-2xl border shadow-sm cursor-pointer hover:shadow-md transition-all group"
            onClick={() => notify('Fetching historical performance trend records...', 'info')}
          >
            <h4 className="font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">Performance Trend</h4>
            <div className="flex items-end gap-2 h-32">
              {[40, 65, 55, 80, 75, 90].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-slate-100 rounded-md overflow-hidden relative" style={{height: '100%'}}>
                    <div className={`absolute bottom-0 left-0 right-0 ${i === 5 ? 'gradient-bg' : 'bg-indigo-400/50'} rounded-md transition-all`} style={{height: `${h}%`}}></div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold">M{i+1}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">Average Score</p>
                <p className="text-xl font-bold text-slate-900">8.4/10</p>
              </div>
              <div className="flex items-center gap-1 text-teal-600 font-bold text-sm">
                <TrendingUp size={16} />
                +14.2%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Performance;
