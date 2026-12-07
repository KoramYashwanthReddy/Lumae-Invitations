import React, { useState, useRef } from 'react';
import { useAssetStore } from '../../stores/useAssetStore';
import { useUploadStore } from '../../stores/useUploadStore';
import { useLayerStore } from '../../stores/useLayerStore';
import { useSelectionStore } from '../../stores/useSelectionStore';
import { Search, UploadCloud, Folder, Heart, Filter, MoreVertical, X } from 'lucide-react';
import { Asset, AssetType } from '../../types';

export function AssetBrowser() {
  const { assets, addAsset } = useAssetStore();
  const { addTask, updateTaskProgress, completeTask } = useUploadStore();
  const { addElement } = useLayerStore();
  const { setSelectedIds } = useSelectionStore();
  
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<AssetType | 'all'>('all');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter assets
  const filteredAssets = assets.filter(a => {
    if (filterType !== 'all' && a.type !== filterType) return false;
    if (search && !a.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  // Handle local file selection
  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach(file => {
      // Very basic local preview generator for images/videos
      const isImage = file.type.startsWith('image/');
      
      const taskId = addTask(file);
      
      // Simulate upload delay, then convert to base64 for local dev
      let progress = 0;
      const interval = setInterval(() => {
        progress += 20;
        updateTaskProgress(taskId, progress);
        if (progress >= 100) {
          clearInterval(interval);
          completeTask(taskId);
          
          if (isImage) {
            const reader = new FileReader();
            reader.onload = (e) => {
              addAsset({
                id: `asset-${Date.now()}-${file.name}`,
                name: file.name,
                type: 'image',
                url: e.target?.result as string,
                sizeBytes: file.size,
                dateAdded: new Date().toISOString(),
                tags: ['uploaded'],
                folderId: null,
                isFavorite: false
              });
            };
            reader.readAsDataURL(file);
          }
        }
      }, 200);
    });
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleAssetClick = (asset: Asset) => {
    // Add to canvas
    if (asset.type === 'image') {
      const newId = `img-${Date.now()}`;
      addElement({
        id: newId,
        type: 'image',
        name: asset.name,
        parentId: null,
        x: 200,
        y: 200,
        width: 300,
        height: 300,
        rotation: 0,
        opacity: 1,
        fill: 'transparent',
        src: asset.url,
        isLocked: false,
        isHidden: false
      });
      setSelectedIds(new Set([newId]));
    }
  };

  return (
    <div 
      className="flex flex-col h-full bg-white relative"
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      {dragActive && (
        <div className="absolute inset-0 bg-purple-500/10 border-2 border-purple-500 border-dashed rounded-lg z-50 flex items-center justify-center pointer-events-none">
          <div className="bg-white px-4 py-2 rounded shadow-lg font-bold text-purple-600 flex items-center gap-2">
            <UploadCloud className="w-5 h-5" />
            Drop files to upload
          </div>
        </div>
      )}

      {/* Header & Search */}
      <div className="p-4 border-b border-slate-100 flex flex-col gap-3 shrink-0">
        <h2 className="font-bold text-slate-800">Your Library</h2>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search assets..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-100 border border-slate-200 rounded-lg text-sm placeholder-slate-400 outline-none focus:bg-white focus:border-purple-600 transition-all"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
          <button 
            onClick={() => setFilterType('all')}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${filterType === 'all' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            All
          </button>
          <button 
            onClick={() => setFilterType('image')}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${filterType === 'image' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            Images
          </button>
          <button 
            onClick={() => setFilterType('video')}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${filterType === 'video' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            Video
          </button>
          <button className="px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center gap-1">
            <Folder className="w-3 h-3" /> Folders
          </button>
        </div>
      </div>

      {/* Upload Button */}
      <div className="p-4 shrink-0">
        <input 
          type="file" 
          multiple 
          className="hidden" 
          ref={fileInputRef} 
          onChange={(e) => handleFiles(e.target.files)}
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
        >
          <UploadCloud className="w-4 h-4" />
          Upload Media
        </button>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-4 pt-0">
        {filteredAssets.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-3">
            <UploadCloud className="w-8 h-8 opacity-50" />
            <p className="text-sm font-medium text-center">No assets found.<br/>Drag & Drop to upload.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {filteredAssets.map(asset => (
              <div 
                key={asset.id} 
                className="group relative aspect-square rounded-lg border border-slate-200 overflow-hidden bg-slate-50 cursor-pointer hover:border-purple-500 transition-colors"
                onClick={() => handleAssetClick(asset)}
              >
                {asset.type === 'image' && (
                  <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />
                )}
                {asset.type === 'video' && (
                  <div className="w-full h-full flex items-center justify-center bg-slate-900 text-white text-xs font-bold">VIDEO</div>
                )}
                
                {/* Overlay actions */}
                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <button className="p-1 bg-white/90 hover:bg-white rounded text-slate-700 shadow-sm" onClick={(e) => { e.stopPropagation(); /* handle fav */ }}>
                    <Heart className={`w-3 h-3 ${asset.isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>
                  <button className="p-1 bg-white/90 hover:bg-white rounded text-slate-700 shadow-sm" onClick={(e) => { e.stopPropagation(); /* handle menu */ }}>
                    <MoreVertical className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
