import React from 'react';
import { useLayerStore } from '../../stores/useLayerStore';
import { useSelectionStore } from '../../stores/useSelectionStore';
import { Search, Layers as LayersIcon, FolderPlus, Trash2 } from 'lucide-react';
import { LayerTree } from './LayerTree';

export function LayerPanel() {
  const { pages, activePageIndex } = useLayerStore();
  const { selectedIds, clearSelection } = useSelectionStore();
  
  const activePage = pages[activePageIndex];
  const elements = activePage?.elements || [];

  return (
    <div className="flex flex-col h-full bg-white text-slate-800 text-sm">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <h3 className="font-semibold text-slate-800 flex items-center gap-2">
          <LayersIcon className="w-4 h-4 text-purple-600" />
          Layers
        </h3>
        <div className="flex gap-1">
          <button className="p-1.5 rounded hover:bg-slate-100 text-slate-500 transition" title="Add Group">
            <FolderPlus className="w-4 h-4" />
          </button>
          <button className="p-1.5 rounded hover:bg-slate-100 text-slate-500 transition" title="Delete Selected">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Search / Filter can go here */}
      
      <div className="flex-1 overflow-y-auto pt-2 -mx-2 px-2" onClick={() => clearSelection()}>
        <LayerTree elements={elements} />
      </div>
    </div>
  );
}
