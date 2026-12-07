import React from 'react';
import { useCollaborationStore } from '../../stores/useCollaborationStore';
import { X, Link2, Users, Lock, Globe } from 'lucide-react';

export function ShareDialog() {
  const { isShareOpen, toggleShare } = useCollaborationStore();

  if (!isShareOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-[480px] max-w-full overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-800">Share design</h2>
          <button onClick={toggleShare} className="p-1 text-slate-400 hover:text-slate-600 rounded hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Add people</label>
            <div className="flex items-center gap-2">
              <input 
                type="text" 
                placeholder="Enter email addresses or names..." 
                className="flex-1 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:border-purple-500 outline-none"
              />
              <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-colors">
                Invite
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Link Settings</label>
            
            <div className="flex items-center gap-4 p-3 rounded-xl border border-purple-100 bg-purple-50/50">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="font-bold text-slate-800 text-sm">Anyone with the link</div>
                <div className="text-xs text-slate-500">Anyone on the internet can view and comment</div>
              </div>
              <select className="bg-transparent border-none text-sm font-semibold text-slate-600 cursor-pointer outline-none hover:text-purple-600">
                <option>can view</option>
                <option>can comment</option>
                <option>can edit</option>
              </select>
            </div>

            <div className="flex items-center gap-4 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="font-bold text-slate-800 text-sm">Restricted</div>
                <div className="text-xs text-slate-500">Only invited people can access</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <button className="flex items-center gap-2 text-slate-600 hover:text-slate-800 font-bold text-sm px-4 py-2 hover:bg-slate-200 rounded-lg transition-colors">
            <Link2 className="w-4 h-4" />
            Copy Link
          </button>
          <button onClick={toggleShare} className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-6 py-2 rounded-lg text-sm transition-colors">
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
