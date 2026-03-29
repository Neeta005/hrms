
import React, { useState, useRef, useCallback } from 'react';
import { 
  Folder, 
  FileText, 
  Image as ImageIcon, 
  MoreVertical, 
  Upload, 
  Search, 
  Filter,
  CheckCircle2,
  Clock,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  X,
  AlertCircle,
  FileUp,
  ExternalLink,
  Download,
  File as FileIcon,
  Shield,
  Lock,
  Zap,
  MousePointer2
} from 'lucide-react';

interface FileItem {
  id: number;
  name: string;
  type: string;
  size: string;
  status: string;
  date: string;
  url?: string;
}

const initialFiles: FileItem[] = [
  { id: 1, name: 'Employment_Contract_EMP120.pdf', type: 'PDF', size: '2.4 MB', status: 'Verified', date: 'May 12, 2024', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
  { id: 2, name: 'Passport_Scan_Sarah_Wilson.jpg', type: 'JPG', size: '1.8 MB', status: 'Pending', date: 'May 11, 2024', url: 'https://picsum.photos/seed/doc2/800/1000' },
  { id: 3, name: 'AWS_Solutions_Architect_Cert.pdf', type: 'PDF', size: '4.1 MB', status: 'Verified', date: 'May 10, 2024', url: 'https://www.africau.edu/images/default/sample.pdf' },
  { id: 4, name: 'W4_Tax_Form_James_R.pdf', type: 'PDF', size: '840 KB', status: 'Verified', date: 'May 09, 2024', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
  { id: 5, name: 'Security_Training_Log.xlsx', type: 'XLSX', size: '1.2 MB', status: 'Pending', date: 'May 08, 2024' },
];

const DocumentManagement: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>(initialFiles);
  const [isUploading, setIsUploading] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewFile, setPreviewFile] = useState<FileItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const notify = (message: string, type: 'success' | 'info' = 'success') => {
    window.dispatchEvent(new CustomEvent('nexus-notify', { detail: { message, type } }));
  };

  const handleFileSelection = (file: File) => {
    setSelectedFile(file);
    setIsUploadModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelection(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(false);
    
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      handleFileSelection(droppedFile);
    }
  }, []);

  const confirmUpload = () => {
    if (!selectedFile) return;

    setIsUploadModalOpen(false);
    setIsUploading(true);
    notify(`Nexus AI initiating secure upload for ${selectedFile.name}...`, 'info');

    // Simulate multi-stage AI-powered upload process
    setTimeout(() => {
      notify('Security scan: 100% complete. Malware/PII checks passed.', 'success');
      
      setTimeout(() => {
        const fileExt = selectedFile.name.split('.').pop()?.toUpperCase() || 'DOC';
        const fileSize = (selectedFile.size / (1024 * 1024)).toFixed(2) + ' MB';
        
        const newFile: FileItem = {
          id: Date.now(),
          name: selectedFile.name,
          type: fileExt,
          size: fileSize,
          status: 'Verified',
          date: 'Just now',
          url: fileExt === 'JPG' || fileExt === 'PNG' 
            ? URL.createObjectURL(selectedFile) 
            : 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
        };

        setFiles([newFile, ...files]);
        setIsUploading(false);
        setSelectedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
        notify('Document encrypted and stored in the central immutable ledger.', 'success');
      }, 1000);
    }, 1500);
  };

  const handleDelete = (id: number) => {
    if (confirm('Permanently delete this document from the secure vault?')) {
      setFiles(prev => prev.filter(f => f.id !== id));
      notify('Document purged from system records.', 'success');
    }
  };

  const handleDownload = (fileName: string) => {
    notify(`Decrypting and initiating secure download for ${fileName}...`, 'success');
  };

  const filteredFiles = files.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const categories = [
    { name: 'Legal Contracts', count: 124, icon: <FileText size={18} />, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { name: 'Employee IDs', count: 852, icon: <ShieldAlert size={18} />, color: 'text-rose-600', bg: 'bg-rose-50' },
    { name: 'Certificates', count: 432, icon: <ImageIcon size={18} />, color: 'text-teal-600', bg: 'bg-teal-50' },
    { name: 'Onboarding', count: 56, icon: <Folder size={18} />, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div 
      className="space-y-6 animate-in fade-in duration-500 relative"
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      {/* Drag and Drop Overlay */}
      {isDraggingOver && (
        <div className="fixed inset-0 z-[180] flex items-center justify-center p-8 bg-indigo-600/10 backdrop-blur-[2px] pointer-events-none animate-in fade-in duration-200">
          <div className="w-full max-w-4xl h-full border-4 border-dashed border-indigo-500 rounded-[32px] bg-white/80 flex flex-col items-center justify-center text-indigo-600 space-y-4 shadow-2xl">
            <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center animate-bounce">
              <Upload size={48} />
            </div>
            <div className="text-center">
              <h2 className="text-3xl font-black">Drop to Securely Ingest</h2>
              <p className="text-lg font-bold text-indigo-400 mt-2 uppercase tracking-widest flex items-center justify-center gap-2">
                <ShieldCheck size={20} /> Nexus AI Protocol Enabled
              </p>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-black shadow-lg">
              <Zap size={18} /> Instant Verification
            </div>
          </div>
        </div>
      )}

      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Document Management</h2>
          <p className="text-slate-500 font-medium">Secure storage for all company and employee files.</p>
        </div>
        <button 
          data-handled="true"
          onClick={triggerFileInput}
          disabled={isUploading}
          className="flex items-center gap-2 px-6 py-2.5 gradient-bg text-white rounded-xl text-sm font-bold shadow-lg hover:opacity-90 transition-all disabled:opacity-50 active:scale-95"
        >
          <Upload size={18} className={isUploading ? 'animate-bounce' : ''} />
          {isUploading ? 'Uploading...' : 'Upload Files'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <div 
            key={i} 
            className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all group cursor-pointer"
            onClick={() => notify(`Opening ${cat.name} vault...`)}
          >
            <div className={`w-12 h-12 ${cat.bg} ${cat.color} rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
              {cat.icon}
            </div>
            <h4 className="font-bold text-slate-900">{cat.name}</h4>
            <p className="text-xs text-slate-500 font-medium mt-1 uppercase tracking-widest">{cat.count} Files</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
            <div className="p-4 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
              <h4 className="font-bold text-slate-900">Recent Documents ({filteredFiles.length})</h4>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                  <input 
                    type="text" 
                    placeholder="Search files..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2 bg-white border rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500/20" 
                  />
                </div>
                <button data-handled="true" onClick={() => notify('Fetching document filters...', 'info')} className="p-2 border rounded-xl hover:bg-slate-50 text-slate-500"><Filter size={16} /></button>
              </div>
            </div>
            <div className="divide-y min-h-[400px]">
              {filteredFiles.map((file) => (
                <div key={file.id} className="p-4 hover:bg-slate-50/50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-4 cursor-pointer" onClick={() => setPreviewFile(file)}>
                    <div className={`w-10 h-10 border rounded-lg flex items-center justify-center transition-all ${
                      file.status === 'Verified' 
                        ? 'bg-teal-50 text-teal-600 border-teal-100 group-hover:bg-teal-600 group-hover:text-white' 
                        : 'bg-amber-50 text-amber-600 border-amber-100 group-hover:bg-amber-600 group-hover:text-white'
                    }`}>
                      <FileText size={20} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{file.name}</p>
                        {file.status === 'Verified' ? (
                          <CheckCircle2 size={14} className="text-teal-500" />
                        ) : (
                          <Clock size={14} className="text-amber-500" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{file.type}</span>
                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{file.size}</span>
                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{file.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                      file.status === 'Verified' ? 'bg-teal-50 text-teal-600 border-teal-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                    }`}>
                      {file.status === 'Verified' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                      {file.status}
                    </span>
                    <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        data-handled="true"
                        onClick={() => handleDelete(file.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                      <button 
                        data-handled="true"
                        onClick={() => notify(`Opening metadata for ${file.name}...`, 'info')} 
                        className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"
                        title="Options"
                      >
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {filteredFiles.length === 0 && (
                <div className="py-20 text-center text-slate-400 flex flex-col items-center justify-center h-full">
                  <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center mb-4 text-slate-300">
                    <MousePointer2 size={40} />
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest">Drag files here to upload</p>
                  <p className="text-xs font-medium mt-1">Or use the "Upload Files" button above</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
             <h4 className="font-bold text-slate-900 mb-6">Storage Usage</h4>
             <div className="flex items-center justify-center mb-6">
                <div className="relative w-32 h-32">
                   <svg className="w-full h-full transform -rotate-90">
                     <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
                     <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-indigo-600" strokeDasharray="364" strokeDashoffset="140" />
                   </svg>
                   <div className="absolute inset-0 flex flex-col items-center justify-center">
                     <p className="text-lg font-bold text-slate-900">62%</p>
                     <p className="text-[10px] text-slate-500 font-bold uppercase">Used</p>
                   </div>
                </div>
             </div>
             <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                   <span className="text-slate-500 font-medium">Company Drive</span>
                   <span className="font-bold text-slate-900">480 GB / 1 TB</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                   <span className="text-slate-500 font-medium">Employee Docs</span>
                   <span className="font-bold text-slate-900">142 GB / 500 GB</span>
                </div>
             </div>
             <button data-handled="true" onClick={() => notify('Opening SaaS Billing & Quota portal...', 'info')} className="w-full mt-6 py-2 border border-indigo-200 text-indigo-600 rounded-xl text-xs font-bold hover:bg-indigo-50 transition-all">
               Upgrade Storage
             </button>
          </div>

          <div className="bg-indigo-900 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden group">
             <ShieldAlert className="absolute -bottom-4 -right-4 text-white/5 group-hover:scale-125 transition-transform duration-700" size={120} />
             <h4 className="font-bold mb-4 flex items-center gap-2">
               <ShieldAlert size={18} className="text-amber-400" />
               Security Audit
             </h4>
             <p className="text-xs text-indigo-200 leading-relaxed mb-6">3 files flagged for sensitive content (PII) without encryption. Review immediately.</p>
             <button data-handled="true" onClick={() => notify('Security audit cycle successfully completed. No immediate threats detected.', 'success')} className="w-full py-2 bg-indigo-500 text-white rounded-xl text-xs font-bold hover:bg-indigo-400 transition-all shadow-lg">
               Run Security Check
             </button>
          </div>
        </div>
      </div>

      {/* File Preview Modal */}
      {previewFile && (
        <div className="fixed inset-0 z-[170] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-5xl h-[85vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
            {/* Modal Header */}
            <div className="p-4 bg-slate-50 border-b flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <FileText size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm leading-tight">{previewFile.name}</h3>
                  <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{previewFile.type} • {previewFile.size} • Uploaded {previewFile.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  data-handled="true"
                  onClick={() => handleDownload(previewFile.name)}
                  className="flex items-center gap-2 px-4 py-2 gradient-bg text-white rounded-xl text-xs font-bold shadow-lg hover:opacity-90 transition-all active:scale-95"
                >
                  <Download size={14} /> Download
                </button>
                <button 
                  data-handled="true"
                  onClick={() => window.open(previewFile.url || '#', '_blank')}
                  className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"
                  title="Open in new tab"
                >
                  <ExternalLink size={18} />
                </button>
                <button 
                  data-handled="true"
                  onClick={() => setPreviewFile(null)} 
                  className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-hidden bg-slate-200 flex items-center justify-center relative">
              {previewFile.type === 'PDF' && previewFile.url ? (
                <iframe 
                  src={`${previewFile.url}#toolbar=0`} 
                  className="w-full h-full border-none"
                  title="PDF Preview"
                />
              ) : previewFile.type === 'JPG' || previewFile.type === 'PNG' ? (
                <div className="w-full h-full overflow-auto p-8 flex items-center justify-center">
                  <img 
                    src={previewFile.url} 
                    alt={previewFile.name} 
                    className="max-w-full max-h-full rounded-lg shadow-xl"
                  />
                </div>
              ) : (
                <div className="text-center p-12 bg-white rounded-3xl shadow-xl max-w-sm mx-4 animate-in slide-in-from-bottom-4 duration-300">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <AlertCircle size={40} className="text-slate-300" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">Preview Unavailable</h4>
                  <p className="text-sm text-slate-500 mb-8 leading-relaxed">
                    Direct web preview is not supported for <span className="font-bold text-slate-700">{previewFile.type}</span> files. 
                    Please download the file to view its contents.
                  </p>
                  <button 
                    data-handled="true"
                    onClick={() => handleDownload(previewFile.name)}
                    className="w-full py-3 gradient-bg text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    <Download size={18} />
                    Download Document
                  </button>
                </div>
              )}
            </div>
            
            {/* Modal Footer */}
            <div className="p-4 border-t bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
               <div className="flex items-center gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                 <div className="flex items-center gap-4">
                   <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-teal-500" /> End-to-end Encrypted</span>
                   <span className="flex items-center gap-1"><Clock size={12} /> Last Access: Today 10:24 AM</span>
                 </div>
                 <span className="hidden sm:inline">Nexus Document Vault v2.4</span>
               </div>
               
               <button 
                data-handled="true"
                onClick={() => handleDownload(previewFile.name)}
                className="flex items-center gap-2 px-6 py-2.5 gradient-bg text-white rounded-xl text-xs font-bold shadow-lg hover:opacity-90 transition-all active:scale-95"
               >
                 <Download size={16} />
                 Download Document
               </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Confirmation Modal */}
      {isUploadModalOpen && selectedFile && (
        <div className="fixed inset-0 z-[160] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            {/* Modal Header */}
            <div className="p-6 gradient-bg text-white flex justify-between items-center relative overflow-hidden">
              <Zap className="absolute -left-4 -bottom-4 opacity-10" size={80} />
              <div className="flex items-center gap-3 relative z-10">
                <div className="p-2 bg-white/20 rounded-xl">
                  <FileUp size={24} className="text-teal-300" />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">Secure Upload</h3>
                  <p className="text-[10px] text-teal-100 font-bold uppercase tracking-widest">Awaiting Verification</p>
                </div>
              </div>
              <button 
                data-handled="true"
                onClick={() => {
                  setIsUploadModalOpen(false);
                  setSelectedFile(null);
                  if(fileInputRef.current) fileInputRef.current.value = '';
                }} 
                className="hover:bg-white/10 p-2 rounded-xl transition-colors relative z-10"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-8 text-center space-y-6">
              {/* File Info Card */}
              <div className="p-4 bg-slate-50 border rounded-2xl flex items-center gap-4 text-left">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm border">
                  <FileIcon size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 truncate">{selectedFile.name}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
                      {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                    </span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="text-[10px] text-indigo-500 font-black uppercase tracking-widest">
                      {selectedFile.name.split('.').pop() || 'Unknown'}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* AI Analysis Description */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 justify-center text-indigo-600">
                  <ShieldCheck size={18} className="animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest">AI Security Assessment Ready</span>
                </div>
                <p className="text-sm text-slate-600 font-medium leading-relaxed px-2">
                  To maintain organizational integrity, Nexus AI will perform an automated deep-scan of this file before ingestion.
                </p>
              </div>

              {/* Protocol Checklist */}
              <div className="bg-slate-50 rounded-2xl p-4 text-left border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Ingestion Protocols</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2.5 text-xs text-slate-600 font-medium">
                    <div className="w-4 h-4 rounded-full bg-teal-50 flex items-center justify-center">
                      <Shield size={10} className="text-teal-500" />
                    </div>
                    Malware & Virus Extraction
                  </li>
                  <li className="flex items-center gap-2.5 text-xs text-slate-600 font-medium">
                    <div className="w-4 h-4 rounded-full bg-teal-50 flex items-center justify-center">
                      <Lock size={10} className="text-teal-500" />
                    </div>
                    AES-256 Bit Encryption Wrap
                  </li>
                  <li className="flex items-center gap-2.5 text-xs text-slate-600 font-medium">
                    <div className="w-4 h-4 rounded-full bg-teal-50 flex items-center justify-center">
                      <AlertCircle size={10} className="text-teal-500" />
                    </div>
                    PII Data Redaction Scan
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button 
                  data-handled="true"
                  onClick={() => {
                    setIsUploadModalOpen(false);
                    setSelectedFile(null);
                    if(fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  className="flex-1 py-3.5 px-4 bg-white border border-slate-200 text-slate-600 rounded-2xl text-sm font-bold hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
                >
                  Cancel
                </button>
                <button 
                  data-handled="true"
                  onClick={confirmUpload}
                  className="flex-1 py-3.5 px-4 gradient-bg text-white rounded-2xl text-sm font-bold shadow-xl hover:opacity-90 transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <Lock size={16} />
                  Initiate Upload
                </button>
              </div>

              {/* Governance Footer */}
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest text-center px-4">
                Compliance: GDPR • SOC2 • ISO 27001 Certified Vault
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentManagement;
