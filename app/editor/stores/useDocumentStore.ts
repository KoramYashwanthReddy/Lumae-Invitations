import { create } from 'zustand';
import { Document, PageData, HistoryEntry, VersionSnapshot } from '../types';

interface DocumentState {
  documents: Document[];
  activeDocumentId: string | null;

  // Global Actions
  createDocument: () => string;
  openDocument: (doc: Document) => void;
  closeDocument: (id: string) => void;
  switchDocument: (id: string) => void;

  // Active Document Actions
  updatePages: (updater: (prev: PageData[]) => PageData[], description?: string, isContinuous?: boolean) => void;
  setPages: (pages: PageData[]) => void;
  setActivePageIndex: (index: number) => void;
  addPage: () => void;
  duplicatePage: (index: number) => void;
  deletePage: (index: number) => void;
  reorderPages: (fromIndex: number, toIndex: number) => void;
  
  // History Actions (Scoped to active document)
  undo: () => void;
  redo: () => void;
  createVersionSnapshot: (name: string) => void;
  restoreVersionSnapshot: (versionId: string) => void;
  deleteVersionSnapshot: (versionId: string) => void;
}

const generateDefaultDocument = (id: string): Document => {
  const defaultPage: PageData = {
    id: `page-${Date.now()}`,
    title: "Page 1",
    background: "#ffffff",
    elements: [],
  };
  const initHistory: HistoryEntry = {
    id: `hist-${Date.now()}`,
    timestamp: new Date().toISOString(),
    description: 'Document Created',
    pagesState: [defaultPage]
  };
  return {
    id,
    title: `Untitled Design`,
    pages: [defaultPage],
    activePageIndex: 0,
    history: [initHistory],
    historyPointer: 0,
    versions: [],
    metadata: {
      createdDate: new Date().toISOString(),
      modifiedDate: new Date().toISOString(),
    }
  };
};

const initialDoc = generateDefaultDocument(`doc-${Date.now()}`);

export const useDocumentStore = create<DocumentState>((set, get) => ({
  documents: [initialDoc],
  activeDocumentId: initialDoc.id,

  createDocument: () => {
    const newDocId = `doc-${Date.now()}`;
    const newDoc = generateDefaultDocument(newDocId);
    set((state) => ({
      documents: [...state.documents, newDoc],
      activeDocumentId: newDocId
    }));
    return newDocId;
  },

  openDocument: (doc) => set((state) => {
    if (!state.documents.find(d => d.id === doc.id)) {
      return { documents: [...state.documents, doc], activeDocumentId: doc.id };
    }
    return { activeDocumentId: doc.id };
  }),

  closeDocument: (id) => set((state) => {
    const nextDocs = state.documents.filter(d => d.id !== id);
    if (nextDocs.length === 0) {
      const newDoc = generateDefaultDocument(`doc-${Date.now()}`);
      return { documents: [newDoc], activeDocumentId: newDoc.id };
    }
    const nextActiveId = state.activeDocumentId === id ? nextDocs[nextDocs.length - 1].id : state.activeDocumentId;
    return { documents: nextDocs, activeDocumentId: nextActiveId };
  }),

  switchDocument: (id) => set({ activeDocumentId: id }),

  updatePages: (updater, description = 'Update Elements', isContinuous = false) => set((state) => {
    const activeDoc = state.documents.find(d => d.id === state.activeDocumentId);
    if (!activeDoc) return state;

    const nextPages = updater(activeDoc.pages);
    let nextHistory = activeDoc.history.slice(0, activeDoc.historyPointer + 1);
    
    if (isContinuous && activeDoc.historyPointer > 0) {
      // Overwrite the last history entry instead of pushing a new one
      nextHistory[nextHistory.length - 1] = {
        ...nextHistory[nextHistory.length - 1],
        timestamp: new Date().toISOString(),
        pagesState: JSON.parse(JSON.stringify(nextPages))
      };
    } else {
      nextHistory.push({
        id: `hist-${Date.now()}-${Math.random()}`,
        timestamp: new Date().toISOString(),
        description,
        pagesState: JSON.parse(JSON.stringify(nextPages))
      });
    }

    const nextDocs = state.documents.map(d => 
      d.id === activeDoc.id ? { 
        ...d, 
        pages: nextPages,
        history: nextHistory,
        historyPointer: nextHistory.length - 1,
        metadata: { ...d.metadata, modifiedDate: new Date().toISOString() }
      } : d
    );
    return { documents: nextDocs };
  }),

  setPages: (pages) => set((state) => {
    const activeDoc = state.documents.find(d => d.id === state.activeDocumentId);
    if (!activeDoc) return state;

    const cloned = JSON.parse(JSON.stringify(pages));
    const initHist: HistoryEntry = {
      id: `hist-${Date.now()}`,
      timestamp: new Date().toISOString(),
      description: 'Template Applied',
      pagesState: cloned
    };

    const nextDocs = state.documents.map(d => 
      d.id === activeDoc.id ? { 
        ...d, 
        pages: cloned,
        history: [initHist], 
        historyPointer: 0,
        activePageIndex: 0
      } : d
    );
    return { documents: nextDocs };
  }),

  setActivePageIndex: (index) => set((state) => {
    const nextDocs = state.documents.map(d => 
      d.id === state.activeDocumentId ? { ...d, activePageIndex: index } : d
    );
    return { documents: nextDocs };
  }),

  addPage: () => set((state) => {
    const activeDoc = state.documents.find(d => d.id === state.activeDocumentId);
    if (!activeDoc) return state;

    const newPage: PageData = {
      id: `page-${Date.now()}`,
      title: `Page ${activeDoc.pages.length + 1}`,
      background: "#ffffff",
      elements: [],
    };
    
    const nextPages = [...activeDoc.pages, newPage];
    const nextHistory = activeDoc.history.slice(0, activeDoc.historyPointer + 1);
    nextHistory.push({
      id: `hist-${Date.now()}`,
      timestamp: new Date().toISOString(),
      description: 'Add Page',
      pagesState: JSON.parse(JSON.stringify(nextPages))
    });

    const nextDocs = state.documents.map(d => 
      d.id === activeDoc.id ? { 
        ...d, 
        pages: nextPages,
        activePageIndex: nextPages.length - 1,
        history: nextHistory,
        historyPointer: nextHistory.length - 1
      } : d
    );
    return { documents: nextDocs };
  }),

  duplicatePage: (index) => set((state) => {
    const activeDoc = state.documents.find(d => d.id === state.activeDocumentId);
    if (!activeDoc || !activeDoc.pages[index]) return state;

    const duplicated = JSON.parse(JSON.stringify(activeDoc.pages[index]));
    duplicated.id = `page-${Date.now()}`;
    duplicated.title = `${duplicated.title} (Copy)`;

    const nextPages = [...activeDoc.pages];
    nextPages.splice(index + 1, 0, duplicated);

    const nextHistory = activeDoc.history.slice(0, activeDoc.historyPointer + 1);
    nextHistory.push({
      id: `hist-${Date.now()}`,
      timestamp: new Date().toISOString(),
      description: 'Duplicate Page',
      pagesState: JSON.parse(JSON.stringify(nextPages))
    });

    const nextDocs = state.documents.map(d => 
      d.id === activeDoc.id ? { 
        ...d, 
        pages: nextPages,
        activePageIndex: index + 1,
        history: nextHistory,
        historyPointer: nextHistory.length - 1
      } : d
    );
    return { documents: nextDocs };
  }),

  deletePage: (index) => set((state) => {
    const activeDoc = state.documents.find(d => d.id === state.activeDocumentId);
    if (!activeDoc || activeDoc.pages.length <= 1) return state; 

    const nextPages = activeDoc.pages.filter((_, i) => i !== index);
    const nextIndex = Math.max(0, index > activeDoc.activePageIndex ? activeDoc.activePageIndex : activeDoc.activePageIndex - 1);

    const nextHistory = activeDoc.history.slice(0, activeDoc.historyPointer + 1);
    nextHistory.push({
      id: `hist-${Date.now()}`,
      timestamp: new Date().toISOString(),
      description: 'Delete Page',
      pagesState: JSON.parse(JSON.stringify(nextPages))
    });

    const nextDocs = state.documents.map(d => 
      d.id === activeDoc.id ? { 
        ...d, 
        pages: nextPages,
        activePageIndex: nextIndex,
        history: nextHistory,
        historyPointer: nextHistory.length - 1
      } : d
    );
    return { documents: nextDocs };
  }),

  reorderPages: (fromIndex, toIndex) => set((state) => {
    const activeDoc = state.documents.find(d => d.id === state.activeDocumentId);
    if (!activeDoc) return state;

    const nextPages = [...activeDoc.pages];
    const [moved] = nextPages.splice(fromIndex, 1);
    nextPages.splice(toIndex, 0, moved);

    let nextIndex = activeDoc.activePageIndex;
    if (activeDoc.activePageIndex === fromIndex) {
      nextIndex = toIndex;
    } else if (activeDoc.activePageIndex > fromIndex && activeDoc.activePageIndex <= toIndex) {
      nextIndex--;
    } else if (activeDoc.activePageIndex < fromIndex && activeDoc.activePageIndex >= toIndex) {
      nextIndex++;
    }

    const nextHistory = activeDoc.history.slice(0, activeDoc.historyPointer + 1);
    nextHistory.push({
      id: `hist-${Date.now()}`,
      timestamp: new Date().toISOString(),
      description: 'Reorder Pages',
      pagesState: JSON.parse(JSON.stringify(nextPages))
    });

    const nextDocs = state.documents.map(d => 
      d.id === activeDoc.id ? { 
        ...d, 
        pages: nextPages,
        activePageIndex: nextIndex,
        history: nextHistory,
        historyPointer: nextHistory.length - 1
      } : d
    );
    return { documents: nextDocs };
  }),

  undo: () => set((state) => {
    const activeDoc = state.documents.find(d => d.id === state.activeDocumentId);
    if (!activeDoc || activeDoc.historyPointer <= 0) return state;

    const nextPointer = activeDoc.historyPointer - 1;
    const restoredPages = JSON.parse(JSON.stringify(activeDoc.history[nextPointer].pagesState));

    const nextDocs = state.documents.map(d => 
      d.id === activeDoc.id ? { 
        ...d, 
        pages: restoredPages,
        historyPointer: nextPointer
      } : d
    );
    return { documents: nextDocs };
  }),

  redo: () => set((state) => {
    const activeDoc = state.documents.find(d => d.id === state.activeDocumentId);
    if (!activeDoc || activeDoc.historyPointer >= activeDoc.history.length - 1) return state;

    const nextPointer = activeDoc.historyPointer + 1;
    const restoredPages = JSON.parse(JSON.stringify(activeDoc.history[nextPointer].pagesState));

    const nextDocs = state.documents.map(d => 
      d.id === activeDoc.id ? { 
        ...d, 
        pages: restoredPages,
        historyPointer: nextPointer
      } : d
    );
    return { documents: nextDocs };
  }),

  createVersionSnapshot: (name: string) => set((state) => {
    const activeDoc = state.documents.find(d => d.id === state.activeDocumentId);
    if (!activeDoc) return state;

    const snapshot: VersionSnapshot = {
      id: `ver-${Date.now()}`,
      name,
      timestamp: new Date().toISOString(),
      pagesState: JSON.parse(JSON.stringify(activeDoc.pages))
    };

    const nextDocs = state.documents.map(d => 
      d.id === activeDoc.id ? { ...d, versions: [...d.versions, snapshot] } : d
    );
    return { documents: nextDocs };
  }),

  restoreVersionSnapshot: (versionId: string) => set((state) => {
    const activeDoc = state.documents.find(d => d.id === state.activeDocumentId);
    if (!activeDoc) return state;

    const version = activeDoc.versions.find(v => v.id === versionId);
    if (!version) return state;

    const restoredPages = JSON.parse(JSON.stringify(version.pagesState));
    
    // Add restoration to history
    const nextHistory = activeDoc.history.slice(0, activeDoc.historyPointer + 1);
    nextHistory.push({
      id: `hist-${Date.now()}`,
      timestamp: new Date().toISOString(),
      description: `Restored Version: ${version.name}`,
      pagesState: JSON.parse(JSON.stringify(restoredPages))
    });

    const nextDocs = state.documents.map(d => 
      d.id === activeDoc.id ? { 
        ...d, 
        pages: restoredPages,
        history: nextHistory,
        historyPointer: nextHistory.length - 1
      } : d
    );
    return { documents: nextDocs };
  }),

  deleteVersionSnapshot: (versionId: string) => set((state) => {
    const activeDoc = state.documents.find(d => d.id === state.activeDocumentId);
    if (!activeDoc) return state;

    const nextVersions = activeDoc.versions.filter(v => v.id !== versionId);
    const nextDocs = state.documents.map(d => 
      d.id === activeDoc.id ? { ...d, versions: nextVersions } : d
    );
    return { documents: nextDocs };
  })
}));
