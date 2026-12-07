import { create } from 'zustand';
import { Asset, AssetFolder } from '../types';

interface AssetState {
  assets: Asset[];
  folders: AssetFolder[];
  
  // Actions
  addAsset: (asset: Asset) => void;
  removeAsset: (id: string) => void;
  updateAsset: (id: string, updates: Partial<Asset>) => void;
  
  addFolder: (folder: AssetFolder) => void;
  removeFolder: (id: string) => void;
}

export const useAssetStore = create<AssetState>((set) => ({
  assets: [
    // Pre-seed with some dummy data to simulate a populated library
    {
      id: 'asset-1',
      name: 'Sample Background',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&auto=format&fit=crop&q=80',
      sizeBytes: 1024000,
      dateAdded: new Date().toISOString(),
      tags: ['background', 'anime'],
      folderId: null,
      isFavorite: false
    }
  ],
  folders: [],
  
  addAsset: (asset) => set((state) => ({ assets: [...state.assets, asset] })),
  removeAsset: (id) => set((state) => ({ assets: state.assets.filter(a => a.id !== id) })),
  updateAsset: (id, updates) => set((state) => ({
    assets: state.assets.map(a => a.id === id ? { ...a, ...updates } : a)
  })),
  
  addFolder: (folder) => set((state) => ({ folders: [...state.folders, folder] })),
  removeFolder: (id) => set((state) => ({ folders: state.folders.filter(f => f.id !== id) }))
}));
