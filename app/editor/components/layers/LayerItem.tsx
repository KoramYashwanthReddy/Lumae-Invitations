import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { CanvasElement } from '../../types';
import { useSelectionStore } from '../../stores/useSelectionStore';
import { useLayerStore } from '../../stores/useLayerStore';
import { 
  Type, Image as ImageIcon, Square, Circle, Triangle, Play, 
  Folder, Lock, Unlock, Eye, EyeOff, LayoutTemplate 
} from 'lucide-react';

interface LayerItemProps {
  element: CanvasElement;
  depth: number;
}

const getIconForType = (type: string) => {
  switch (type) {
    case 'text': return <Type className="w-3.5 h-3.5" />;
    case 'image': return <ImageIcon className="w-3.5 h-3.5" />;
    case 'rect': return <Square className="w-3.5 h-3.5" />;
    case 'circle': return <Circle className="w-3.5 h-3.5" />;
    case 'triangle': return <Triangle className="w-3.5 h-3.5" />;
    case 'video': return <Play className="w-3.5 h-3.5" />;
    case 'group': return <Folder className="w-3.5 h-3.5 fill-current" />;
    case 'frame': return <LayoutTemplate className="w-3.5 h-3.5" />;
    default: return <Square className="w-3.5 h-3.5" />;
  }
};

export function LayerItem({ element, depth }: LayerItemProps) {
  const { selectedIds, select } = useSelectionStore();
  const { updateElement } = useLayerStore();
  const [isHovered, setIsHovered] = useState(false);
  
  const isSelected = selectedIds.has(element.id);
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: element.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    paddingLeft: `${depth * 16 + 8}px`,
  };

  const handleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    select(element.id, e.shiftKey || e.ctrlKey || e.metaKey);
  };

  const toggleLock = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateElement(element.id, { isLocked: !element.isLocked });
  };

  const toggleVisibility = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateElement(element.id, { isHidden: !element.isHidden });
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={handleSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        flex items-center gap-2 pr-2 py-1.5 rounded-md cursor-pointer select-none transition-colors
        ${isSelected ? 'bg-purple-100 text-purple-900' : 'hover:bg-slate-100 text-slate-700'}
        ${isDragging ? 'opacity-50 z-50 shadow-md bg-white' : ''}
        ${element.isHidden ? 'opacity-50' : ''}
      `}
    >
      <div 
        {...attributes} 
        {...listeners}
        className={`w-4 h-4 flex items-center justify-center text-slate-400 cursor-grab active:cursor-grabbing ${isHovered ? 'opacity-100' : 'opacity-0'} transition-opacity`}
      >
        <svg width="10" height="14" viewBox="0 0 10 14" fill="currentColor">
          <circle cx="3" cy="3" r="1.5" />
          <circle cx="3" cy="7" r="1.5" />
          <circle cx="3" cy="11" r="1.5" />
          <circle cx="7" cy="3" r="1.5" />
          <circle cx="7" cy="7" r="1.5" />
          <circle cx="7" cy="11" r="1.5" />
        </svg>
      </div>
      
      <div className="flex items-center justify-center w-5 h-5 text-slate-500">
        {getIconForType(element.type)}
      </div>
      
      <span className="flex-1 truncate text-[13px] font-medium leading-none mt-0.5">
        {element.name || element.type}
      </span>
      
      {/* Right actions (Lock / Hide) */}
      <div className={`flex items-center gap-1 ${isHovered || element.isLocked || element.isHidden ? 'opacity-100' : 'opacity-0'} transition-opacity`}>
        <button onClick={toggleLock} className="p-1 hover:bg-slate-200 rounded text-slate-400 hover:text-slate-700">
          {element.isLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
        </button>
        <button onClick={toggleVisibility} className="p-1 hover:bg-slate-200 rounded text-slate-400 hover:text-slate-700">
          {element.isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
}
