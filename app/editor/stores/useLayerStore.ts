import { create } from 'zustand';
import { CanvasElement, PageData } from '../types';

interface LayerState {
  pages: PageData[];
  activePageIndex: number;
  
  // Actions
  setPages: (pages: PageData[]) => void;
  setActivePageIndex: (index: number) => void;
  
  // Element Actions (apply to active page)
  addElement: (element: CanvasElement) => void;
  updateElement: (id: string, updates: Partial<CanvasElement>) => void;
  deleteElements: (ids: string[]) => void;
  reorderElements: (newElements: CanvasElement[]) => void;
  
  // Hierarchy Actions
  groupElements: (groupId: string, childIds: string[]) => void;
  ungroupElements: (groupId: string) => void;
  moveElementToParent: (elementId: string, newParentId: string | null) => void;
}

export const useLayerStore = create<LayerState>((set, get) => ({
  pages: [
    {
      id: "page-1",
      title: "Add page title",
      background: "#ffffff",
      elements: [
        {
          id: "element-welcome-text",
          type: "text",
          name: "Welcome Text",
          parentId: null,
          x: 182,
          y: 200,
          width: 500,
          height: 100,
          rotation: 0,
          fill: "#6e89f5",
          text: "Welcome to Lumae Editor",
          fontSize: 42,
          fontFamily: "Inter",
          fontWeight: "bold",
          fontStyle: "normal",
          textDecoration: "none",
          textAlign: "center",
          opacity: 1,
          isLocked: false,
          isHidden: false,
        },
        {
          id: "element-welcome-sub",
          type: "text",
          name: "Subtitle",
          parentId: null,
          x: 182,
          y: 310,
          width: 500,
          height: 60,
          rotation: 0,
          fill: "#203019",
          text: "Click any element to edit, resize, or drag it around.",
          fontSize: 18,
          fontFamily: "Inter",
          fontWeight: "normal",
          fontStyle: "normal",
          textDecoration: "none",
          textAlign: "center",
          opacity: 0.75,
          isLocked: false,
          isHidden: false,
        }
      ],
    }
  ],
  activePageIndex: 0,

  setPages: (pages) => set({ pages }),
  setActivePageIndex: (index) => set({ activePageIndex: index }),

  addElement: (element) => set((state) => {
    const newPages = [...state.pages];
    newPages[state.activePageIndex].elements.push(element);
    return { pages: newPages };
  }),

  updateElement: (id, updates) => set((state) => {
    const newPages = [...state.pages];
    const elements = newPages[state.activePageIndex].elements;
    const index = elements.findIndex(el => el.id === id);
    if (index !== -1) {
      elements[index] = { ...elements[index], ...updates };
    }
    return { pages: newPages };
  }),

  deleteElements: (ids) => set((state) => {
    const newPages = [...state.pages];
    const activePage = newPages[state.activePageIndex];
    activePage.elements = activePage.elements.filter(el => !ids.includes(el.id));
    return { pages: newPages };
  }),

  reorderElements: (newElements) => set((state) => {
    const newPages = [...state.pages];
    newPages[state.activePageIndex].elements = newElements;
    return { pages: newPages };
  }),

  groupElements: (groupId, childIds) => set((state) => {
    const newPages = [...state.pages];
    const elements = newPages[state.activePageIndex].elements;
    
    // Calculate bounding box for the new group
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    elements.forEach(el => {
      if (childIds.includes(el.id)) {
        if (el.x < minX) minX = el.x;
        if (el.y < minY) minY = el.y;
        if (el.x + el.width > maxX) maxX = el.x + el.width;
        if (el.y + el.height > maxY) maxY = el.y + el.height;
      }
    });

    const newGroup: CanvasElement = {
      id: groupId,
      type: 'group',
      name: 'Group',
      parentId: null,
      x: minX,
      y: minY,
      width: maxX - minX,
      height: maxY - minY,
      rotation: 0,
      fill: 'transparent',
      opacity: 1,
      isLocked: false,
      isHidden: false
    };

    // Make group the parent
    elements.forEach(el => {
      if (childIds.includes(el.id)) {
        el.parentId = groupId;
        // Convert to relative coordinates? For simplicity, we can keep absolute coordinates 
        // and just update them when group moves, or implement true relative coordinates.
        // Given complexity, let's stick to absolute coordinates managed by GroupingService.
      }
    });

    // Add group BEFORE its first child in the layer order (or at the top)
    activePage.elements.push(newGroup); // we'll push to end for now

    return { pages: newPages };
  }),

  ungroupElements: (groupId) => set((state) => {
    const newPages = [...state.pages];
    const elements = newPages[state.activePageIndex].elements;
    
    const groupIndex = elements.findIndex(el => el.id === groupId);
    if (groupIndex === -1) return state;

    // Remove group id from children
    elements.forEach(el => {
      if (el.parentId === groupId) {
        el.parentId = null; // Should ideally adopt the group's parent if nested
      }
    });

    // Remove the group itself
    elements.splice(groupIndex, 1);
    
    return { pages: newPages };
  }),

  moveElementToParent: (elementId, newParentId) => set((state) => {
    const newPages = [...state.pages];
    const elements = newPages[state.activePageIndex].elements;
    const element = elements.find(el => el.id === elementId);
    if (element) {
      element.parentId = newParentId;
    }
    return { pages: newPages };
  })
}));
