import React, { useEffect, useState } from 'react';
import { useSelectionStore } from '../../stores/useSelectionStore';
import { useComponentStore } from '../../stores/useComponentStore';
import { useLayerStore } from '../../stores/useLayerStore';
import { 
  Component as ComponentIcon, 
  Unlink, 
  Copy, 
  Trash2, 
  PenTool,
  ArrowRightLeft
} from 'lucide-react';

interface ContextMenuProps {
  x: number;
  y: number;
  onClose: () => void;
}

export function DesignSystemContextMenu({ x, y, onClose }: ContextMenuProps) {
  const { selectedIds } = useSelectionStore();
  const { components, registerComponent } = useComponentStore();
  const { pages, activePageIndex, updateElement, addElement } = useLayerStore();

  const selectedArray = Array.from(selectedIds);
  const elements = pages[activePageIndex].elements;
  const selectedElements = elements.filter(el => selectedIds.has(el.id));

  // If clicking outside, close
  useEffect(() => {
    const handleClick = () => onClose();
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [onClose]);

  if (selectedElements.length === 0) return null;

  const handleCreateComponent = () => {
    // Basic conversion for the first element
    if (selectedElements[0]) {
      registerComponent(selectedElements[0]);
    }
  };

  const handleDetach = () => {
    selectedElements.forEach(el => {
      if (el.componentId) {
        updateElement(el.id, { componentId: undefined, isComponent: false });
      }
    });
  };

  const handleDuplicate = () => {
    selectedElements.forEach(el => {
      const clone = { ...el, id: `clone-${Date.now()}-${Math.random()}`, x: el.x + 20, y: el.y + 20 };
      addElement(clone);
    });
  };

  const isAnyInstance = selectedElements.some(el => el.componentId);

  return (
    <div 
      className="absolute bg-white border border-slate-200 shadow-xl rounded-lg py-2 w-56 z-[100] text-sm text-slate-700"
      style={{ top: y, left: x }}
      onClick={(e) => e.stopPropagation()}
    >
      <button 
        className="w-full flex items-center gap-2 px-4 py-2 hover:bg-slate-50 transition-colors text-left"
        onClick={() => { handleCreateComponent(); onClose(); }}
      >
        <ComponentIcon className="w-4 h-4 text-purple-600" />
        Create Component
        <span className="ml-auto text-xs text-slate-400">Ctrl+Alt+K</span>
      </button>

      {isAnyInstance && (
        <button 
          className="w-full flex items-center gap-2 px-4 py-2 hover:bg-slate-50 transition-colors text-left"
          onClick={() => { handleDetach(); onClose(); }}
        >
          <Unlink className="w-4 h-4" />
          Detach Instance
        </button>
      )}
      
      <div className="h-px bg-slate-100 my-1 w-full" />

      <button 
        className="w-full flex items-center gap-2 px-4 py-2 hover:bg-slate-50 transition-colors text-left"
        onClick={() => { handleDuplicate(); onClose(); }}
      >
        <Copy className="w-4 h-4" />
        Duplicate
        <span className="ml-auto text-xs text-slate-400">Ctrl+D</span>
      </button>

      <button 
        className="w-full flex items-center gap-2 px-4 py-2 hover:bg-red-50 hover:text-red-600 transition-colors text-left"
        onClick={() => { onClose(); /* Handle delete logic */ }}
      >
        <Trash2 className="w-4 h-4" />
        Delete
        <span className="ml-auto text-xs text-slate-400">Del</span>
      </button>
    </div>
  );
}
