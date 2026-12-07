import React from 'react';
import { useDocumentStore } from '../../stores/useDocumentStore';
import { Plus, X } from 'lucide-react';
import { Upload, Download } from 'lucide-react';
import { Play, MonitorPlay } from 'lucide-react';
import { Sparkles } from 'lucide-react';
import { MessageSquare, Users } from 'lucide-react';
import { useCollaborationStore } from '../../stores/useCollaborationStore';
import { AvatarPile } from '../collaboration/AvatarPile';

import { useAIStore } from '../../stores/useAIStore';

import { usePresentationStore } from '../../stores/usePresentationStore';

import { useExportStore } from '../../stores/useExportStore';
import { importDocumentFromJSON } from '../../utils/exportEngine';


export function DocumentTabs() {
  const { documents, activeDocumentId, switchDocument, closeDocument, createDocument, openDocument } = useDocumentStore();
  const { openExportDialog } = useExportStore();
  const { startPresentation } = usePresentationStore();
  const { toggleWorkspace, isWorkspaceOpen } = useAIStore();
  const { toggleComments, isCommentsOpen, toggleShare } = useCollaborationStore();

  
  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const doc = await importDocumentFromJSON(file);
      openDocument(doc);
    } catch (err) {
      console.error(err);
      alert('Failed to import document');
    }
  };

  return (
    <div className="flex items-center h-10 bg-slate-100 border-b border-slate-200 overflow-x-auto hide-scrollbar">
      {documents.map(doc => {
        const isActive = doc.id === activeDocumentId;
        return (
          <div 
            key={doc.id}
            onClick={() => switchDocument(doc.id)}
            className={`group flex items-center h-full px-4 border-r border-slate-200 cursor-pointer min-w-[150px] max-w-[200px] select-none transition-colors ${
              isActive ? 'bg-white border-t-2 border-t-purple-600' : 'hover:bg-slate-200 border-t-2 border-t-transparent'
            }`}
          >
            <span className={`text-xs truncate flex-1 ${isActive ? 'font-bold text-slate-800' : 'font-medium text-slate-500'}`}>
              {doc.title}
            </span>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                closeDocument(doc.id);
              }}
              className={`ml-2 p-1 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? 'hover:bg-slate-100' : 'hover:bg-slate-300'}`}
            >
              <X className="w-3 h-3 text-slate-400 hover:text-slate-600" />
            </button>
          </div>
        );
      })}
      
      <button 
        onClick={createDocument}
        className="h-full px-4 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
        title="New Document"
      >
        <Plus className="w-4 h-4" />
      </button>

      <div className="ml-auto flex items-center h-full pr-4 gap-2">

        {/* Collaboration Tools */}
        <AvatarPile />
        
        <button 
          onClick={toggleComments}
          className={`ml-2 p-1.5 rounded-md hover:bg-slate-200 transition-colors ${isCommentsOpen ? 'bg-slate-200 text-slate-800' : 'text-slate-500'}`}
          title="Comments"
        >
          <MessageSquare className="w-4 h-4" />
        </button>

        <button 
          onClick={toggleShare}
          className="ml-2 flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-md hover:bg-blue-700 shadow-sm transition-colors"
        >
          <Users className="w-3.5 h-3.5" /> Share
        </button>
        <div className="w-[1px] h-4 bg-slate-200 mx-1" />


        {/* Magic AI Toggle */}
        <button 
          onClick={toggleWorkspace}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-md shadow-sm transition-colors border ${isWorkspaceOpen ? 'bg-purple-100 text-purple-700 border-purple-200' : 'bg-white text-purple-600 border-purple-100 hover:bg-purple-50'}`}
          title="Magic Studio AI (Ctrl+J)"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Magic Studio
        </button>
        <div className="w-[1px] h-4 bg-slate-200 mx-1" />

        
      <div className="ml-auto flex items-center h-full pr-4 gap-2">
        
        {/* Presentation Controls */}
        <div className="flex items-center bg-slate-200 p-0.5 rounded-lg mr-2">
          <button 
            onClick={() => startPresentation(activeDocumentId ? documents.find(d => d.id === activeDocumentId)?.activePageIndex || 0 : 0, 'standard')}
            className="flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-white rounded-md transition-colors"
            title="Present Fullscreen"
          >
            <Play className="w-3.5 h-3.5" /> Present
          </button>
          <div className="w-[1px] h-4 bg-slate-300 mx-1" />
          <button 
            onClick={() => startPresentation(activeDocumentId ? documents.find(d => d.id === activeDocumentId)?.activePageIndex || 0 : 0, 'presenter')}
            className="flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-white rounded-md transition-colors"
            title="Presenter View"
          >
            <MonitorPlay className="w-3.5 h-3.5" /> Presenter View
          </button>
        </div>

        <label className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer shadow-sm transition-colors">

          <Upload className="w-3.5 h-3.5" />
          Import
          <input type="file" accept=".lumae,.json" className="hidden" onChange={handleImport} />
        </label>
        
        <button 
          onClick={openExportDialog}
          className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white bg-purple-600 rounded-md hover:bg-purple-700 shadow-sm transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          Export
        </button>
      </div>
    </div>
  );
}
