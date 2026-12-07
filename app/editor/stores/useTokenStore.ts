import { create } from 'zustand';
import { DesignToken } from '../types';

interface TokenStoreState {
  tokens: Record<string, DesignToken>;
  
  // Actions
  setToken: (token: DesignToken) => void;
  deleteToken: (id: string) => void;
}

export const useTokenStore = create<TokenStoreState>((set) => ({
  tokens: {
    // Some default tokens
    'color-primary': { id: 'color-primary', name: 'Primary', type: 'color', value: '#6e89f5' },
    'spacing-md': { id: 'spacing-md', name: 'Medium Spacing', type: 'spacing', value: '16px' }
  },

  setToken: (token) => set((state) => ({
    tokens: { ...state.tokens, [token.id]: token }
  })),

  deleteToken: (id) => set((state) => {
    const newTokens = { ...state.tokens };
    delete newTokens[id];
    return { tokens: newTokens };
  })
}));
