import { create } from 'zustand';
import { Collaborator, Comment } from '../types';

interface CollaborationState {
  // Active Peers
  peers: Record<string, Collaborator>;
  myId: string;
  
  // UI States
  isCommentsOpen: boolean;
  isShareOpen: boolean;
  comments: Comment[];

  // Actions
  setPeers: (peers: Record<string, Collaborator>) => void;
  updatePeerCursor: (id: string, cursor: { x: number; y: number }) => void;
  updatePeerSelection: (id: string, selectedElementId?: string) => void;
  removePeer: (id: string) => void;
  
  toggleComments: () => void;
  toggleShare: () => void;
  
  addComment: (text: string, authorName: string) => void;
  resolveComment: (id: string) => void;
}

export const useCollaborationStore = create<CollaborationState>((set, get) => ({
  peers: {},
  myId: 'local-user-1',
  
  isCommentsOpen: false,
  isShareOpen: false,
  comments: [],

  setPeers: (peers) => set({ peers }),
  
  updatePeerCursor: (id, cursor) => set(state => ({
    peers: {
      ...state.peers,
      [id]: {
        ...state.peers[id],
        cursor
      }
    }
  })),

  updatePeerSelection: (id, selectedElementId) => set(state => ({
    peers: {
      ...state.peers,
      [id]: {
        ...state.peers[id],
        selectedElementId
      }
    }
  })),

  removePeer: (id) => set(state => {
    const newPeers = { ...state.peers };
    delete newPeers[id];
    return { peers: newPeers };
  }),

  toggleComments: () => set(state => ({ isCommentsOpen: !state.isCommentsOpen, isShareOpen: false })),
  toggleShare: () => set(state => ({ isShareOpen: !state.isShareOpen, isCommentsOpen: false })),

  addComment: (text, authorName) => set(state => ({
    comments: [
      ...state.comments,
      {
        id: `comment-${Date.now()}`,
        authorId: state.myId,
        authorName,
        text,
        timestamp: new Date().toISOString(),
        resolved: false
      }
    ]
  })),

  resolveComment: (id) => set(state => ({
    comments: state.comments.map(c => c.id === id ? { ...c, resolved: true } : c)
  }))
}));
