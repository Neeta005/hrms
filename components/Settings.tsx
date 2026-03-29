

import React, { useState } from 'react';
import { 
  Building, 
  ShieldCheck, 
  Bell, 
  Globe, 
  CreditCard, 
  Lock,
  ChevronRight,
  Save,
  Trash2,
  RefreshCw,
  Check,
  Smartphone,
  CreditCard as CardIcon,
  Plus
} from 'lucide-react';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Company');
  const [isSaving, setIsSaving] = useState(false);
  const [companyName, setCompanyName] = useState('Nexus Technology Group');
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    slack: false,
    aiAlerts: true
  });

  const notify = (message: string, type: 'success' | 'info' = 'success') => {
    window.dispatchEvent(new CustomEvent('nexus-notify', { detail: { message, type } }));
  };

  const tabs = [
    { name: 'Company', icon: <Building size={18} /> },
    { name: 'Roles & Permissions', icon: <ShieldCheck size={18} /> },
    { name: 'Notifications', icon: <Bell size={18} /> },
    { name: 'Localization', icon: <Globe size={18} /> },
    { name: 'Billing', icon: <CreditCard size={18} /> },
    { name: 'Security', icon: <Lock size={18} /> },
  ];

  const handleSave = () => {
    setIsSaving(true);
    notify('Syncing system configuration with cloud ledger...', 'info');
    setTimeout(() => {
      setIsSaving(false);
      notify('System configurations updated successfully.', 'success');
    }, 1500);
  };

  const handleReset = () => {
    if (confirm('DANGER: This will reset all system settings to default. Continue?')) {
      notify('System reset initiated. Purging temporary caches...', 'info');
      setTimeout(() => notify('System restored to factory defaults.', 'success'), 1000);
    }
  };

  const toggleNotification = (key: keyof typeof notifications) => {
    const newVal = !notifications[key];
    setNotifications(prev => ({ ...prev, [key]: newVal }));
    // Fix: Cast key to string to resolve TypeScript errors for charAt and slice on line 63
    const keyStr = key as string;
    notify(`${keyStr.charAt(0).toUpperCase() + keyStr.slice(1)} notifications ${newVal ? 'enabled' : 'disabled'}.`, 'info');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">System Settings</h2>
        <div className="flex gap-2">
          <button data-handled="true" onClick={() => notify('Changes discarded.', 'info')} className="px-4 py-2 bg-white border rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-50 transition-all">Discard</button>
          <button 
            data-handled="true"
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 gradient-bg text-white rounded-xl text-sm font-bold shadow-lg hover:opacity-90 transition-all disabled:opacity-50"
          >
            {isSaving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} />}
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="space-y-1">
          {tabs.map(tab => (
            <button
              key={tab.name}
              data-handled="true"
              onClick={() => setActiveTab(tab.name)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.name 
                  ? 'bg-indigo-600 text-white shadow-lg scale-[1.02]' 
                  : 'text-slate-500 hover:bg-white hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                {tab.icon}
                <span className="text-sm font-bold">{tab.name}</span>
              </div>
              <ChevronRight size={14} className={activeTab === tab.name ? 'opacity-100' : 'opacity-0'} />
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl border shadow-sm overflow-hidden min-h-[500px]">
            <div className="p-6 border-b bg-slate-50/50">
              <h3 className="text-lg font-bold text-slate-900">{activeTab} Details</h3>
              <p className="text-sm text-slate-500 font-medium">Modify and manage your {activeTab.toLowerCase()} system parameters.</p>
            </div>
            
            <div className="p-6 space-y-6">
              {activeTab === 'Company' && (
                <div className="space-y-6 max-w-2xl animate-in slide-in-from-bottom-2 duration-300">
                   <div className="flex items-center gap-6">
                     <div 
                        className="w-24 h-24 rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:bg-indigo-50 hover:border-indigo-200 transition-all group"
                        onClick={() => notify('Opening logo uploader...', 'info')}
                     >
                        <Building size={24} className="group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] font-bold uppercase tracking-wider mt-2">Logo</span>
                     </div>
                     <div className="flex-1 space-y-2">
                       <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Company Name</label>
                       <input 
                         type="text" 
                         value={companyName}
                         onChange={(e) => setCompanyName(e.target.value)}
                         className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all" 
                       />
                     </div>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                       <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Industry</label>
                       <select className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" onChange={(e) => notify(`Industry changed to ${e.target.value}`, 'info')}>
                         <option>Software Development</option>
                         <option>Financial Services</option>
                         <option>Health Tech</option>
                       </select>
                     </div>
                     <div className="space-y-2">
                       <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Employee Count</label>
                       <input type="text" defaultValue="1,284" disabled className="w-full px-4 py-3 bg-slate-100 border rounded-xl outline-none cursor-not-allowed opacity-60" />
                     </div>
                   </div>

                   <div className="space-y-2">
                     <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Headquarters Address</label>
                     <textarea rows={3} defaultValue="123 Tech Avenue, Silicon Valley, CA 94025" className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"></textarea>
                   </div>
                </div>
              )}

              {activeTab === 'Roles & Permissions' && (
                <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-900">Access Control Matrix</h4>
                    <button data-handled="true" onClick={() => notify('Opening custom role creator...', 'info')} className="text-xs font-bold text-indigo-600 hover:bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">+ Create Custom Role</button>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-slate-50 border-b">
                          <th className="px-4 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">System Module</th>
                          <th className="px-4 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Admin</th>
                          <th className="px-4 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Manager</th>
                          <th className="px-4 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Employee</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y text-sm">
                        {['Dashboard', 'Employees', 'Payroll', 'Settings', 'Reports'].map(module => (
                          <tr key={module} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-4 py-4 font-bold text-slate-700">{module}</td>
                            <td className="px-4 py-4">
                              <input type="checkbox" defaultChecked onChange={() => notify(`Updated Admin permissions for ${module}`)} className="w-5 h-5 accent-indigo-600 cursor-pointer" />
                            </td>
                            <td className="px-4 py-4">
                              <input type="checkbox" defaultChecked={module !== 'Settings'} onChange={() => notify(`Updated Manager permissions for ${module}`)} className="w-5 h-5 accent-indigo-600 cursor-pointer" />
                            </td>
                            <td className="px-4 py-4">
                              <input type="checkbox" defaultChecked={['Dashboard', 'Reports'].includes(module)} onChange={() => notify(`Updated Employee permissions for ${module}`)} className="w-5 h-5 accent-indigo-600 cursor-pointer" />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'Notifications' && (
                <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-300 max-w-xl">
                  <div className="space-y-4">
                    <h4 className="font-bold text-slate-900">Communication Channels</h4>
                    <div className="space-y-3">
                      {(Object.keys(notifications) as Array<keyof typeof notifications>).map(key => (
                        <div key={key} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border">
                          <div>
                            <p className="text-sm font-bold text-slate-900 capitalize">{key} Notifications</p>
                            <p className="text-xs text-slate-500">Receive system alerts via {key}.</p>
                          </div>
                          <button 
                            data-handled="true"
                            onClick={() => toggleNotification(key)}
                            className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${notifications[key] ? 'bg-indigo-600' : 'bg-slate-300'}`}
                          >
                            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${notifications[key] ? 'translate-x-6' : 'translate-x-0'}`} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                    <button 
                      data-handled="true"
                      onClick={() => notify('Sending test notification...', 'info')}
                      className="text-xs font-bold text-indigo-600 hover:underline"
                    >
                      Send Test Notification
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'Security' && (
                <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-300 max-w-xl">
                  <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex gap-4">
                    <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white shrink-0">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-indigo-900">Two-Factor Authentication</p>
                      <p className="text-xs text-indigo-700 mb-4 leading-relaxed">Add an extra layer of security to your account by requiring more than just a password.</p>
                      <button data-handled="true" onClick={() => notify('Setting up 2FA...', 'info')} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold shadow-md hover:bg-indigo-700 transition-colors">Setup 2FA</button>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-bold text-slate-900">Password Policy</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <Check size={14} className="text-teal-500" /> Minimum 12 characters
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <Check size={14} className="text-teal-500" /> Require special characters
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <Check size={14} className="text-teal-500" /> Rotate every 90 days
                      </div>
                    </div>
                    <button data-handled="true" onClick={() => notify('Updating security policy...', 'info')} className="text-xs font-bold text-indigo-600 hover:underline">Update Policy</button>
                  </div>
                </div>
              )}

              {activeTab === 'Billing' && (
                <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-300">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-6 border-2 border-indigo-600 bg-indigo-50 rounded-2xl relative">
                      <div className="absolute top-4 right-4 bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">CURRENT</div>
                      <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">Enterprise Plan</p>
                      <h4 className="text-3xl font-black text-slate-900 mb-4">$499<span className="text-sm font-normal text-slate-500">/mo</span></h4>
                      <ul className="space-y-2 mb-6">
                        <li className="text-xs text-slate-600 flex items-center gap-2"><Check size={14} className="text-indigo-600" /> Unlimited Employees</li>
                        <li className="text-xs text-slate-600 flex items-center gap-2"><Check size={14} className="text-indigo-600" /> AI Insights Engine</li>
                        <li className="text-xs text-slate-600 flex items-center gap-2"><Check size={14} className="text-indigo-600" /> Advanced DMS</li>
                      </ul>
                      <button data-handled="true" onClick={() => notify('Managing subscription plan...', 'info')} className="w-full py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-lg">Manage Plan</button>
                    </div>
                    
                    <div className="p-6 border border-slate-200 rounded-2xl flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Payment Method</p>
                        <div className="flex items-center gap-4 p-4 bg-slate-50 border rounded-xl mb-4">
                          <CardIcon size={24} className="text-slate-400" />
                          <div>
                            <p className="text-sm font-bold text-slate-900">Visa ending in 4242</p>
                            <p className="text-xs text-slate-500">Expires 12/26</p>
                          </div>
                        </div>
                      </div>
                      <button data-handled="true" onClick={() => notify('Opening payment method editor...', 'info')} className="text-xs font-bold text-indigo-600 flex items-center gap-2 hover:bg-slate-50 p-2 rounded-lg transition-all">
                        <Plus size={14} /> Update Payment Method
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Localization' && (
                <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300 max-w-xl">
                   <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Default Language</label>
                        <select className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" onChange={(e) => notify(`Language changed to ${e.target.value}`, 'info')}>
                          <option>English (United States)</option>
                          <option>Spanish (ES)</option>
                          <option>French (FR)</option>
                          <option>German (DE)</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Timezone</label>
                        <select className="w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none" onChange={(e) => notify(`Timezone changed to ${e.target.value}`, 'info')}>
                          <option>(UTC-08:00) Pacific Time (US & Canada)</option>
                          <option>(UTC+00:00) Greenwich Mean Time</option>
                          <option>(UTC+05:30) India Standard Time</option>
                        </select>
                      </div>
                   </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="p-6 bg-rose-50 rounded-2xl border border-rose-100 flex items-center justify-between group">
            <div>
              <h4 className="text-sm font-bold text-rose-600">Danger Zone</h4>
              <p className="text-xs text-rose-500 font-medium">Permanent system reset or complete data purge.</p>
            </div>
            <button 
              data-handled="true"
              onClick={handleReset}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-rose-200 text-rose-600 rounded-xl text-xs font-bold hover:bg-rose-600 hover:text-white transition-all shadow-sm"
            >
              <Trash2 size={16} />
              Reset System
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
