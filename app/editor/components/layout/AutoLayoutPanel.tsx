import React from 'react';
import { useLayerStore } from '../../stores/useLayerStore';
import { useSelectionStore } from '../../stores/useSelectionStore';
import { LayoutEngine } from '../../services/LayoutEngine';
import { 
  AlignHorizontalJustifyStart, 
  AlignVerticalJustifyStart,
  AlignHorizontalSpaceBetween,
  Plus
} from 'lucide-react';

export function AutoLayoutPanel() {
  const { selectedIds } = useSelectionStore();
  const { pages, activePageIndex, updateElement } = useLayerStore();
  
  const selectedArray = Array.from(selectedIds);
  const elements = pages[activePageIndex].elements;
  const selectedElements = elements.filter(el => selectedIds.has(el.id));
  
  // Only show panel if exactly one group or frame is selected, OR if multiple elements are selected
  // (to allow wrapping them in an auto-layout frame)
  
  if (selectedElements.length === 0) return null;
  
  const target = selectedElements.length === 1 && (selectedElements[0].type === 'group' || selectedElements[0].type === 'frame')
    ? selectedElements[0] 
    : null;

  const handleToggleAutoLayout = () => {
    if (target) {
      const newMode = target.layoutMode === 'horizontal' ? 'none' : 'horizontal';
      updateElement(target.id, { 
        layoutMode: newMode,
        gap: newMode !== 'none' ? 10 : 0,
        padding: newMode !== 'none' ? 10 : 0,
        resizingMode: { width: 'hug', height: 'hug' }
      });
      // A full implementation would trigger LayoutEngine here via an effect or store middleware
    }
  };

  const updateLayoutProp = (updates: any) => {
    if (target) {
      updateElement(target.id, updates);
    }
  };

  return (
    <div className="flex flex-col gap-3 p-4 border-b border-slate-200">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Auto Layout</h3>
        {target ? (
          <button onClick={handleToggleAutoLayout} className="p-1 hover:bg-slate-100 rounded text-slate-500">
            {target.layoutMode && target.layoutMode !== 'none' ? <span className="text-xl leading-none">-</span> : <Plus className="w-4 h-4" />}
          </button>
        ) : (
          <button className="p-1 hover:bg-slate-100 rounded text-slate-500" title="Group into Auto Layout (Shift+A)">
            <Plus className="w-4 h-4" />
          </button>
        )}
      </div>

      {target && target.layoutMode && target.layoutMode !== 'none' && (
        <div className="flex flex-col gap-3">
          {/* Direction */}
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => updateLayoutProp({ layoutMode: 'horizontal' })}
              className={`flex-1 flex justify-center py-1 rounded-md ${target.layoutMode === 'horizontal' ? 'bg-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <AlignHorizontalJustifyStart className="w-4 h-4" />
            </button>
            <button 
              onClick={() => updateLayoutProp({ layoutMode: 'vertical' })}
              className={`flex-1 flex justify-center py-1 rounded-md ${target.layoutMode === 'vertical' ? 'bg-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <AlignVerticalJustifyStart className="w-4 h-4" />
            </button>
            <button 
              onClick={() => updateLayoutProp({ layoutMode: 'wrap' })}
              className={`flex-1 flex justify-center py-1 rounded-md ${target.layoutMode === 'wrap' ? 'bg-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <AlignHorizontalSpaceBetween className="w-4 h-4" />
            </button>
          </div>

          {/* Gap & Padding */}
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-2 py-1.5 focus-within:border-purple-500">
              <span className="text-[10px] font-semibold text-slate-400">Gap</span>
              <input 
                type="number" 
                value={target.gap || 0}
                onChange={(e) => updateLayoutProp({ gap: parseInt(e.target.value) || 0 })}
                className="w-full text-xs outline-none bg-transparent"
              />
            </div>
            <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-2 py-1.5 focus-within:border-purple-500">
              <span className="text-[10px] font-semibold text-slate-400">Pad</span>
              <input 
                type="number" 
                value={typeof target.padding === 'number' ? target.padding : (Array.isArray(target.padding) ? target.padding[0] : 0)}
                onChange={(e) => updateLayoutProp({ padding: parseInt(e.target.value) || 0 })}
                className="w-full text-xs outline-none bg-transparent"
              />
            </div>
          </div>
          
          {/* Alignment grid could go here (the 3x3 grid) */}
        </div>
      )}
    </div>
  );
}
