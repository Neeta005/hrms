
import React, { useState } from 'react';
import { X, Send, Sparkles, User, Bot, AlertCircle } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  insightType?: 'attrition' | 'attendance' | 'performance';
}

const AIAssistant: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      type: 'bot', 
      content: 'Hello Alex! I am your AI HR Assistant. I’ve analyzed the workforce data today.', 
      timestamp: new Date() 
    },
    { 
      id: '2', 
      type: 'bot', 
      content: 'Heads up: 3 employees in the Engineering team are currently at high risk of attrition based on their engagement scores and overtime hours.', 
      timestamp: new Date(),
      insightType: 'attrition'
    },
    { 
      id: '3', 
      type: 'bot', 
      content: 'There is also an attendance anomaly in the Sales department. 12% of the team is working remotely without prior notice.', 
      timestamp: new Date(),
      insightType: 'attendance'
    },
  ]);
  const [input, setInput] = useState('');

  if (!isOpen) return null;

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), type: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    
    // Simulate bot thinking
    setTimeout(() => {
      const botMsg: Message = { 
        id: (Date.now() + 1).toString(), 
        type: 'bot', 
        content: `Analyzing ${input}... Our data suggests the best course of action is to schedule a feedback session with the team leads.`, 
        timestamp: new Date() 
      };
      setMessages(prev => [...prev, botMsg]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 w-full sm:w-[400px] h-full sm:h-[600px] bg-white border sm:rounded-3xl shadow-2xl z-[100] flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
      {/* Header */}
      <div className="gradient-bg p-4 text-white flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
            <Sparkles size={20} className="text-teal-300" />
          </div>
          <div>
            <h3 className="font-bold text-sm leading-tight">Nexus HR AI</h3>
            <p className="text-[10px] text-indigo-100 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse"></span>
              Always active • Smart insights
            </p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 scrollbar-hide">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] flex gap-2 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center ${msg.type === 'user' ? 'bg-indigo-100 text-indigo-600' : 'bg-white border text-slate-600'}`}>
                {msg.type === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.type === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 rounded-tl-none border'
              }`}>
                {msg.insightType && (
                  <div className="flex items-center gap-1.5 mb-2 text-[10px] font-bold uppercase tracking-wider text-rose-500">
                    <AlertCircle size={12} />
                    Critical Insight
                  </div>
                )}
                {msg.content}
                <div className={`text-[9px] mt-1 text-right ${msg.type === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t">
        <div className="flex items-center gap-2 p-1.5 bg-slate-50 border rounded-2xl focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about retention, performance..." 
            className="flex-1 bg-transparent border-none outline-none px-3 text-sm"
          />
          <button 
            onClick={handleSend}
            className="w-10 h-10 gradient-bg text-white rounded-xl flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
