import { create } from 'zustand';
import { CanvasElement } from '../types';

interface ComponentStoreState {
  components: Record<string, CanvasElement>; // Map of main component ID to element data
  
  // Actions
  registerComponent: (element: CanvasElement) => void;
  updateComponent: (id: string, updates: Partial<CanvasElement>) => void;
  deleteComponent: (id: string) => void;
  
  // Registry
  getComponent: (id: string) => CanvasElement | undefined;
}

export const useComponentStore = create<ComponentStoreState>((set, get) => ({
  components: {},

  registerComponent: (element) => set((state) => ({
    components: { ...state.components, [element.id]: { ...element, isComponent: true } }
  })),

  updateComponent: (id, updates) => set((state) => {
    const comp = state.components[id];
    if (!comp) return state;
    return {
      components: {
        ...state.components,
        [id]: { ...comp, ...updates }
      }
    };
  }),

  deleteComponent: (id) => set((state) => {
    const newComponents = { ...state.components };
    delete newComponents[id];
    return { components: newComponents };
  }),

  getComponent: (id) => {
    return get().components[id];
  }
}));
