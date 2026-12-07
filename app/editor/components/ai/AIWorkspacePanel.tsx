import React, { useState, useRef, useEffect } from 'react';
import { useAIStore } from '../../stores/useAIStore';
import { AIProviderType } from '../../services/aiProvider';
import { Sparkles, X, Send, Bot, User, Trash2, Settings2 } from 'lucide-react';

export function AIWorkspacePanel() {
  const { isWorkspaceOpen, toggleWorkspace, chatHistory, isGenerating, sendMessage, clearHistory, providerType, setProviderType } = useAIStore();
  const [input, setInput] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  if (!isWorkspaceOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isGenerating) return;
    sendMessage(input.trim());
    setInput('');
  };

  return (
    <div className="absolute top-[40px] right-0 bottom-[40px] w-[360px] bg-white border-l border-slate-200 z-40 flex flex-col shadow-2xl animate-in slide-in-from-right-8 duration-300">
      
      {/* Header */}
      <div className="h-14 border-b border-slate-100 flex items-center justify-between px-4 shrink-0 bg-gradient-to-r from-purple-50 to-white">
        <div className="flex items-center gap-2 text-purple-700">
          <Sparkles className="w-5 h-5" />
          <span className="font-bold">Magic AI Workspace</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowSettings(!showSettings)} className="p-1.5 text-slate-400 hover:text-slate-600 rounded hover:bg-slate-100">
            <Settings2 className="w-4 h-4" />
          </button>
          <button onClick={toggleWorkspace} className="p-1.5 text-slate-400 hover:text-slate-600 rounded hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Settings Drawer (Inline) */}
      {showSettings && (
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex flex-col gap-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-600 uppercase tracking-wider">AI Provider</span>
            <select 
              value={providerType}
              onChange={(e) => setProviderType(e.target.value as AIProviderType)}
              className="bg-white border border-slate-200 rounded px-2 py-1 outline-none focus:border-purple-500"
            >
              <option value="OpenAI">OpenAI (GPT-4o)</option>
              <option value="Anthropic">Anthropic (Claude 3.5)</option>
              <option value="Gemini">Google (Gemini 1.5)</option>
            </select>
          </div>
          <button onClick={() => { clearHistory(); setShowSettings(false); }} className="flex items-center gap-1.5 text-red-500 hover:text-red-600 font-semibold mt-2">
            <Trash2 className="w-3.5 h-3.5" /> Clear Conversation
          </button>
        </div>
      )}

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {chatHistory.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-slate-200 text-slate-600' : 'bg-purple-100 text-purple-600'}`}>
              {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            
            <div className={`flex flex-col gap-1 max-w-[75%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-slate-800 text-white rounded-tr-sm' 
                  : 'bg-slate-100 text-slate-800 rounded-tl-sm'
              }`}>
                {msg.content}
                {msg.role === 'assistant' && msg.content === '' && isGenerating && (
                  <span className="inline-block w-1.5 h-4 bg-purple-400 animate-pulse ml-1 align-middle" />
                )}
              </div>
              <span className="text-[10px] text-slate-400 px-1">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        <div ref={endOfMessagesRef} />
      </div>

      {/* Prompt Input */}
      <div className="p-4 border-t border-slate-100 bg-white">
        <form onSubmit={handleSubmit} className="relative flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="Ask AI to design, rewrite, or analyze..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pr-12 text-sm outline-none focus:border-purple-500 focus:bg-white resize-none max-h-32 min-h-[44px]"
            rows={1}
          />
          <button 
            type="submit"
            disabled={!input.trim() || isGenerating}
            className="absolute right-2 bottom-2 w-8 h-8 flex items-center justify-center bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:hover:bg-purple-600 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <div className="text-center mt-3">
          <span className="text-[10px] text-slate-400">AI can make mistakes. Consider verifying important information.</span>
        </div>
      </div>

    </div>
  );
}
