import React, { useState } from 'react';
import { useDocumentStore } from '../../stores/useDocumentStore';
import { History, Save, RotateCcw, Clock, MoreVertical, Trash2 } from 'lucide-react';

export function HistoryPanel() {
  const { documents, activeDocumentId, createVersionSnapshot, restoreVersionSnapshot, deleteVersionSnapshot } = useDocumentStore();
  const activeDocument = documents.find(d => d.id === activeDocumentId);
  
  const [newVersionName, setNewVersionName] = useState('');
  const [tab, setTab] = useState<'timeline' | 'versions'>('timeline');

  if (!activeDocument) return null;

  const { history, historyPointer, versions } = activeDocument;

  const handleCreateVersion = () => {
    if (newVersionName.trim()) {
      createVersionSnapshot(newVersionName.trim());
      setNewVersionName('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      <div className="p-4 border-b border-slate-100 flex flex-col gap-3 shrink-0">
        <h2 className="font-bold text-slate-800 flex items-center gap-2">
          <History className="w-5 h-5 text-purple-600" />
          History & Versions
        </h2>
        
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button 
            onClick={() => setTab('timeline')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors ${tab === 'timeline' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Timeline
          </button>
          <button 
            onClick={() => setTab('versions')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors ${tab === 'versions' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Versions
          </button>
        </div>
      </div>

      {tab === 'timeline' && (
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-1">
          {/* Display history in reverse chronological order */}
          {[...history].reverse().map((entry, idx) => {
            // Original index before reverse
            const originalIndex = history.length - 1 - idx;
            const isCurrent = originalIndex === historyPointer;
            const isUndone = originalIndex > historyPointer;

            return (
              <div 
                key={entry.id} 
                className={`flex gap-3 items-start p-2 rounded-lg transition-colors ${isCurrent ? 'bg-purple-50 border border-purple-100' : ''} ${isUndone ? 'opacity-50' : ''}`}
              >
                <div className="mt-0.5 relative flex flex-col items-center">
                  <div className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-purple-600' : 'bg-slate-300'}`} />
                  {idx !== history.length - 1 && <div className="w-[1px] h-full bg-slate-200 absolute top-2 bottom-[-16px]" />}
                </div>
                <div className="flex flex-col">
                  <span className={`text-xs font-semibold ${isCurrent ? 'text-purple-700' : 'text-slate-700'}`}>
                    {entry.description}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'versions' && (
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-slate-100 flex flex-col gap-2 shrink-0">
            <span className="text-xs font-bold text-slate-500 uppercase">Save current state</span>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Version name..." 
                value={newVersionName}
                onChange={(e) => setNewVersionName(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-purple-600"
              />
              <button 
                onClick={handleCreateVersion}
                disabled={!newVersionName.trim()}
                className="p-1.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 transition-colors"
              >
                <Save className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {versions.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-slate-400 py-10 gap-2">
                <Clock className="w-8 h-8 opacity-50" />
                <span className="text-xs font-medium">No named versions saved.</span>
              </div>
            ) : (
              [...versions].reverse().map(version => (
                <div key={version.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex flex-col gap-2 group">
                  <div className="flex items-start justify-between">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-800">{version.name}</span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(version.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                      <button 
                        onClick={() => restoreVersionSnapshot(version.id)}
                        className="p-1 text-slate-500 hover:text-purple-600 hover:bg-purple-50 rounded"
                        title="Restore this version"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => deleteVersionSnapshot(version.id)}
                        className="p-1 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded"
                        title="Delete version"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
