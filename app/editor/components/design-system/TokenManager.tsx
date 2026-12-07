import React, { useState } from 'react';
import { useTokenStore } from '../../stores/useTokenStore';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { DesignToken } from '../../types';

export function TokenManager() {
  const { tokens, setToken, deleteToken } = useTokenStore();
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState<Partial<DesignToken>>({});

  const tokenList = Object.values(tokens);
  
  const handleSave = () => {
    if (draft.id && draft.name && draft.type && draft.value) {
      setToken(draft as DesignToken);
    }
    setIsEditing(null);
  };

  return (
    <div className="flex flex-col gap-4 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-800">Design Tokens</h3>
        <button 
          onClick={() => {
            const newId = `token-${Date.now()}`;
            setDraft({ id: newId, name: 'New Token', type: 'color', value: '#000000' });
            setIsEditing(newId);
          }}
          className="flex items-center gap-1 text-xs font-semibold text-purple-600 hover:text-purple-700 bg-purple-50 hover:bg-purple-100 px-2 py-1 rounded"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Token
        </button>
      </div>

      <div className="flex flex-col gap-2">
        {tokenList.map(token => (
          <div key={token.id} className="flex items-center justify-between p-2 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
            {isEditing === token.id ? (
              <div className="flex flex-col gap-2 w-full">
                <input 
                  type="text" 
                  value={draft.name || ''} 
                  onChange={e => setDraft({ ...draft, name: e.target.value })}
                  className="px-2 py-1 border rounded text-xs"
                />
                <input 
                  type="text" 
                  value={draft.value || ''} 
                  onChange={e => setDraft({ ...draft, value: e.target.value })}
                  className="px-2 py-1 border rounded text-xs"
                />
                <div className="flex justify-end gap-2 mt-2">
                  <button onClick={() => setIsEditing(null)} className="text-xs text-slate-500">Cancel</button>
                  <button onClick={handleSave} className="text-xs text-purple-600 font-semibold">Save</button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  {token.type === 'color' && (
                    <div className="w-4 h-4 rounded-full border border-slate-200" style={{ backgroundColor: token.value }} />
                  )}
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-slate-700">{token.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{token.value}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => {
                    setDraft(token);
                    setIsEditing(token.id);
                  }} className="p-1.5 text-slate-400 hover:bg-slate-200 rounded">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => deleteToken(token.id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
