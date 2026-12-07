import { create } from 'zustand';

interface LayoutState {
  // Grid
  showGrid: boolean;
  snapToGrid: boolean;
  gridSize: number;
  
  // Guides & Snapping
  showGuides: boolean;
  snapToObjects: boolean;
  snapStrength: number;
  
  // Actions
  setShowGrid: (show: boolean) => void;
  setSnapToGrid: (snap: boolean) => void;
  setGridSize: (size: number) => void;
  setShowGuides: (show: boolean) => void;
  setSnapToObjects: (snap: boolean) => void;
}

export const useLayoutStore = create<LayoutState>((set) => ({
  showGrid: false,
  snapToGrid: false,
  gridSize: 10,
  
  showGuides: true,
  snapToObjects: true,
  snapStrength: 5,
  
  setShowGrid: (show) => set({ showGrid: show }),
  setSnapToGrid: (snap) => set({ snapToGrid: snap }),
  setGridSize: (size) => set({ gridSize: size }),
  setShowGuides: (show) => set({ showGuides: show }),
  setSnapToObjects: (snap) => set({ snapToObjects: snap })
}));
