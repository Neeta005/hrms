
import React, { useState } from 'react';
import { 
  Plus, 
  MoreHorizontal, 
  MessageCircle, 
  Paperclip, 
  Star,
  Search,
  Filter,
  UserPlus,
  X,
  Briefcase,
  Eye,
  Trash2
} from 'lucide-react';

interface Candidate {
  id: string;
  name: string;
  role: string;
  rating: number;
  avatar: string;
  comments: number;
  files: number;
  tags: string[];
  stage: string;
}

const initialCandidates: Candidate[] = [
  { id: 'C001', name: 'Alex Thompson', role: 'UX Designer', rating: 4, avatar: 'https://picsum.photos/seed/alex-t/40/40', comments: 2, files: 1, tags: ['Experienced', 'Design'], stage: 'Applied' },
  { id: 'C002', name: 'Jordan Lee', role: 'Product Manager', rating: 3, avatar: 'https://picsum.photos/seed/jordan/40/40', comments: 0, files: 3, tags: ['Strategic'], stage: 'Applied' },
  { id: 'C003', name: 'Sasha Grey', role: 'Data Scientist', rating: 5, avatar: 'https://picsum.photos/seed/sasha/40/40', comments: 5, files: 2, tags: ['PhD', 'ML'], stage: 'Screening' },
  { id: 'C004', name: 'Taylor Swift', role: 'Frontend Lead', rating: 4, avatar: 'https://picsum.photos/seed/taylor/40/40', comments: 8, files: 4, tags: ['Expert', 'React'], stage: 'Interview' },
  { id: 'C005', name: 'Bruce Wayne', role: 'Security Architect', rating: 5, avatar: 'https://picsum.photos/seed/bruce/40/40', comments: 12, files: 6, tags: ['Master'], stage: 'Offer' },
];

const columns = [
  { id: 'Applied', title: 'Applied', color: 'bg-indigo-500' },
  { id: 'Screening', title: 'Screening', color: 'bg-teal-500' },
  { id: 'Interview', title: 'Interview', color: 'bg-amber-500' },
  { id: 'Offer', title: 'Offer', color: 'bg-fuchsia-500' },
  { id: 'Hired', title: 'Hired', color: 'bg-emerald-500' },
];

const Recruitment: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>(initialCandidates);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const notify = (message: string, type: 'success' | 'info' = 'success') => {
    window.dispatchEvent(new CustomEvent('nexus-notify', { detail: { message, type } }));
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggingId(id);
    e.dataTransfer.setData('candidateId', id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    if (dragOverColumn !== columnId) setDragOverColumn(columnId);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX >= rect.right || e.clientY < rect.top || e.clientY >= rect.bottom) {
        setDragOverColumn(null);
    }
  };

  const handleDrop = (e: React.DragEvent, targetStage: string) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('candidateId');
    if (!id) return;

    setCandidates(prev => prev.map(c => c.id === id ? { ...c, stage: targetStage } : c));
    setDraggingId(null);
    setDragOverColumn(null);
    notify(`Candidate moved to ${targetStage} stage successfully.`, 'success');
  };

  const deleteCandidate = (id: string) => {
    if(confirm('Archive this candidate application?')) {
      setCandidates(prev => prev.filter(c => c.id !== id));
      notify('Candidate application archived successfully.', 'success');
    }
  };

  const handleAddCandidate = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    const newCandidate: Candidate = {
      id: `C${Math.floor(100 + Math.random() * 900)}`,
      name: formData.get('name') as string || 'New Applicant',
      role: formData.get('role') as string || 'Product Specialist',
      rating: 3,
      avatar: `https://picsum.photos/seed/${Math.random()}/40/40`,
      comments: 0,
      files: 0,
      tags: ['New'],
      stage: formData.get('stage') as string || 'Applied'
    };

    setCandidates([...candidates, newCandidate]);
    setIsModalOpen(false);
    notify(`Application created for ${newCandidate.name}.`, 'success');
  };

  const filteredCandidates = candidates.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Recruitment Pipeline</h2>
          <p className="text-slate-500 font-medium">Drag candidates across stages to update hiring progress.</p>
        </div>
        <div className="flex gap-2">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search pipeline..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
              />
            </div>
            <button 
                data-handled="true"
                onClick={() => notify('Opening job vacancy dashboard...', 'info')}
                className="flex items-center gap-2 px-4 py-2 bg-white border rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
            >
                <Briefcase size={18} />
                Job Openings
            </button>
            <button 
                data-handled="true"
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 gradient-bg text-white rounded-xl text-sm font-bold shadow-lg hover:opacity-90 transition-all active:scale-95"
            >
                <UserPlus size={18} />
                Add Candidate
            </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto pb-6 scrollbar-hide">
        <div className="flex gap-6 min-h-full">
          {columns.map(column => {
            const columnCandidates = filteredCandidates.filter(c => c.stage === column.id);
            return (
              <div 
                key={column.id} 
                className="w-80 shrink-0 flex flex-col space-y-4"
                onDragOver={(e) => handleDragOver(e, column.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, column.id)}
              >
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${column.color}`}></div>
                    <h3 className="font-bold text-slate-900">{column.title}</h3>
                    <span className="bg-slate-200 text-slate-600 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                      {columnCandidates.length}
                    </span>
                  </div>
                  <button 
                    data-handled="true"
                    onClick={() => {
                        setIsModalOpen(true);
                        notify(`Opening onboarding modal for ${column.title} stage.`, 'info');
                    }}
                    className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                   >
                    <Plus size={16} />
                   </button>
                </div>

                <div className={`flex-1 p-3 rounded-2xl border border-dashed transition-all duration-300 space-y-3 min-h-[600px] ${
                  dragOverColumn === column.id 
                    ? 'bg-indigo-50 border-indigo-400 scale-[1.01]' 
                    : 'bg-slate-100/50 border-slate-200'
                }`}>
                  {columnCandidates.map(candidate => (
                    <div 
                      key={candidate.id} 
                      draggable
                      onDragStart={(e) => handleDragStart(e, candidate.id)}
                      onDragEnd={() => { setDraggingId(null); setDragOverColumn(null); }}
                      className={`bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing group ${
                        draggingId === candidate.id ? 'opacity-30 border-indigo-300' : 'opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-1 cursor-help" title="Candidate Rating" onClick={() => notify(`Candidate rating: ${candidate.rating}/5`)}>
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={10} className={`${i < candidate.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                          ))}
                        </div>
                        <div className="relative flex items-center gap-1">
                          <button 
                            data-handled="true"
                            onClick={() => notify(`Viewing full application for ${candidate.name}...`, 'info')}
                            className="p-1 text-slate-300 hover:text-indigo-600 transition-colors"
                          >
                            <Eye size={14} />
                          </button>
                          <button 
                            data-handled="true"
                            onClick={() => deleteCandidate(candidate.id)}
                            className="p-1 text-slate-300 hover:text-rose-600 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      
                      <h4 className="font-bold text-slate-900 text-sm">{candidate.name}</h4>
                      <p className="text-xs text-slate-500 mb-3">{candidate.role}</p>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {candidate.tags.map(tag => (
                          <span 
                            key={tag} 
                            onClick={() => notify(`Filtering pipeline by tag: ${tag}...`)}
                            className="px-2 py-0.5 bg-slate-50 text-[9px] font-bold text-slate-500 border rounded-md uppercase tracking-widest cursor-pointer hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-50 pt-3">
                        <div className="flex items-center gap-3">
                          <div 
                            className="flex items-center gap-1 text-[10px] text-slate-400 font-bold cursor-pointer hover:text-slate-600"
                            onClick={() => notify(`Opening comment thread for ${candidate.name}...`)}
                          >
                            <MessageCircle size={12} /> {candidate.comments}
                          </div>
                          <div 
                            className="flex items-center gap-1 text-[10px] text-slate-400 font-bold cursor-pointer hover:text-slate-600"
                            onClick={() => notify(`Fetching uploaded files for ${candidate.name}...`)}
                          >
                            <Paperclip size={12} /> {candidate.files}
                          </div>
                        </div>
                        <img 
                          src={candidate.avatar} 
                          alt={candidate.name} 
                          className="w-8 h-8 rounded-lg ring-2 ring-white shadow-sm cursor-pointer hover:scale-110 transition-transform" 
                          onClick={() => notify(`Opening ${candidate.name}'s profile summary.`)}
                        />
                      </div>
                    </div>
                  ))}
                  
                  {columnCandidates.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-40 text-slate-400 border border-dashed rounded-xl border-slate-300 bg-white/40">
                      <p className="text-xs font-bold uppercase tracking-widest">No Matches</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Candidate Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-6 gradient-bg text-white flex justify-between items-center">
              <h3 className="font-bold text-lg">New Candidate Entry</h3>
              <button 
                data-handled="true"
                onClick={() => setIsModalOpen(false)} 
                className="hover:bg-white/10 p-1 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddCandidate} className="p-8 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
                <input name="name" required type="text" className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20" placeholder="e.g. Robert California" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Position Title</label>
                <input name="role" required type="text" className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20" placeholder="e.g. Chief Risk Officer" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Source</label>
                  <select name="source" className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none">
                    <option>LinkedIn</option>
                    <option>Referral</option>
                    <option>Company Website</option>
                    <option>Headhunter</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Stage</label>
                  <select name="stage" className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none">
                    {columns.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </div>
              </div>
              <div className="pt-4">
                <button 
                  data-handled="true"
                  type="submit"
                  className="w-full py-4 gradient-bg text-white rounded-2xl font-bold shadow-xl hover:opacity-90 transition-all active:scale-95"
                >
                  Create Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recruitment;
