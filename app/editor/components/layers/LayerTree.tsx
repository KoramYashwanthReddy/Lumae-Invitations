import React, { useMemo } from 'react';
import { CanvasElement } from '../../types';
import { LayerItem } from './LayerItem';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, arrayMove, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useLayerStore } from '../../stores/useLayerStore';

interface LayerTreeProps {
  elements: CanvasElement[];
}

// Helper to flatten the hierarchy for rendering
function flattenTree(elements: CanvasElement[], parentId: string | null = null, depth = 0): (CanvasElement & { depth: number })[] {
  let result: (CanvasElement & { depth: number })[] = [];
  
  // Find children of current parent (reverse order for z-index: top layers first)
  const children = elements.filter(e => e.parentId === parentId).reverse();
  
  for (const child of children) {
    result.push({ ...child, depth });
    if (child.type === 'group' || child.type === 'frame') {
      result = result.concat(flattenTree(elements, child.id, depth + 1));
    }
  }
  
  return result;
}

export function LayerTree({ elements }: LayerTreeProps) {
  const { reorderElements } = useLayerStore();
  
  const flattenedLayers = useMemo(() => flattenTree(elements), [elements]);
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      }
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      // Find the original indices in the original elements array
      const oldIndex = elements.findIndex((item) => item.id === active.id);
      const newIndex = elements.findIndex((item) => item.id === over.id);
      
      if (oldIndex !== -1 && newIndex !== -1) {
        reorderElements(arrayMove(elements, oldIndex, newIndex));
      }
    }
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={flattenedLayers.map(l => l.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-0.5">
          {flattenedLayers.map(layer => (
            <LayerItem key={layer.id} element={layer} depth={layer.depth} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
