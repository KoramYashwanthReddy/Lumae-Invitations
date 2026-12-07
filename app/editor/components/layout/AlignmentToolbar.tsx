import React from 'react';
import { useSelectionStore } from '../../stores/useSelectionStore';
import { useLayerStore } from '../../stores/useLayerStore';
import { AlignmentService } from '../../services/AlignmentService';
import { 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  AlignTop, 
  AlignVerticalSpaceAround, 
  AlignBottom
} from 'lucide-react';

export function AlignmentToolbar() {
  const { selectedIds } = useSelectionStore();
  const { pages, activePageIndex, updateElement } = useLayerStore();
  
  const selectedArray = Array.from(selectedIds);
  const elements = pages[activePageIndex].elements;
  
  // Need at least 2 elements to align them to each other, or 1 to align to canvas/parent
  if (selectedArray.length < 2) {
    return (
      <div className="flex items-center gap-1 opacity-50 pointer-events-none p-2 border-b border-slate-200">
        <button className="p-1.5 text-slate-500 rounded"><AlignLeft className="w-4 h-4" /></button>
        <button className="p-1.5 text-slate-500 rounded"><AlignCenter className="w-4 h-4" /></button>
        <button className="p-1.5 text-slate-500 rounded"><AlignRight className="w-4 h-4" /></button>
        <div className="w-px h-4 bg-slate-300 mx-1" />
        <button className="p-1.5 text-slate-500 rounded"><AlignTop className="w-4 h-4" /></button>
        <button className="p-1.5 text-slate-500 rounded"><AlignVerticalSpaceAround className="w-4 h-4" /></button>
        <button className="p-1.5 text-slate-500 rounded"><AlignBottom className="w-4 h-4" /></button>
      </div>
    );
  }

  const handleAlign = (alignment: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom') => {
    const updates = AlignmentService.alignElements(elements, selectedArray, alignment);
    updates.forEach(u => updateElement(u.id, u.updates));
  };

  return (
    <div className="flex items-center gap-1 p-2 border-b border-slate-200">
      <button onClick={() => handleAlign('left')} className="p-1.5 hover:bg-slate-100 text-slate-600 rounded transition" title="Align Left">
        <AlignLeft className="w-4 h-4" />
      </button>
      <button onClick={() => handleAlign('center')} className="p-1.5 hover:bg-slate-100 text-slate-600 rounded transition" title="Align Horizontal Centers">
        <AlignCenter className="w-4 h-4" />
      </button>
      <button onClick={() => handleAlign('right')} className="p-1.5 hover:bg-slate-100 text-slate-600 rounded transition" title="Align Right">
        <AlignRight className="w-4 h-4" />
      </button>
      
      <div className="w-px h-4 bg-slate-300 mx-1" />
      
      <button onClick={() => handleAlign('top')} className="p-1.5 hover:bg-slate-100 text-slate-600 rounded transition" title="Align Top">
        <AlignTop className="w-4 h-4" />
      </button>
      <button onClick={() => handleAlign('middle')} className="p-1.5 hover:bg-slate-100 text-slate-600 rounded transition" title="Align Vertical Centers">
        <AlignVerticalSpaceAround className="w-4 h-4" />
      </button>
      <button onClick={() => handleAlign('bottom')} className="p-1.5 hover:bg-slate-100 text-slate-600 rounded transition" title="Align Bottom">
        <AlignBottom className="w-4 h-4" />
      </button>
    </div>
  );
}
