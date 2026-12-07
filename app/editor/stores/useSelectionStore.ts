import { create } from 'zustand';

interface SelectionState {
  selectedIds: Set<string>;
  
  // Selection Actions
  select: (id: string, multi?: boolean) => void;
  selectAll: (ids: string[]) => void;
  deselect: (id: string) => void;
  clearSelection: () => void;
  setSelectedIds: (ids: Set<string> | ((prev: Set<string>) => Set<string>)) => void;
}

export const useSelectionStore = create<SelectionState>((set) => ({
  selectedIds: new Set(),

  select: (id, multi = false) => set((state) => {
    if (multi) {
      const newSet = new Set(state.selectedIds);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return { selectedIds: newSet };
    }
    return { selectedIds: new Set([id]) };
  }),

  selectAll: (ids) => set({ selectedIds: new Set(ids) }),

  deselect: (id) => set((state) => {
    const newSet = new Set(state.selectedIds);
    newSet.delete(id);
    return { selectedIds: newSet };
  }),

  clearSelection: () => set({ selectedIds: new Set() }),
  
  setSelectedIds: (arg) => set((state) => ({ 
    selectedIds: typeof arg === 'function' ? arg(state.selectedIds) : arg 
  }))
}));
