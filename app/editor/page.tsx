"use client";

import { useLayerStore } from './stores/useLayerStore';
import { useComponentStore } from './stores/useComponentStore';
import { useDocumentStore } from './stores/useDocumentStore';
import { DocumentTabs } from './components/documents/DocumentTabs';
import { ExportDialog } from './components/export/ExportDialog';
import { LiveCursors } from './components/collaboration/LiveCursors';
import { CommentsDrawer } from './components/collaboration/CommentsDrawer';
import { ShareDialog } from './components/collaboration/ShareDialog';
import { useCollaborationStore } from './stores/useCollaborationStore';
import { AIWorkspacePanel } from './components/ai/AIWorkspacePanel';
import { MagicTextToolbar } from './components/ai/MagicTextToolbar';
import { useAIStore } from './stores/useAIStore';
import { PresentationPlayer } from './components/presentation/PresentationPlayer';
import { PresenterView } from './components/presentation/PresenterView';


import { useSelectionStore } from './stores/useSelectionStore';
import { LayerPanel } from './components/layers/LayerPanel';
import { AlignmentToolbar } from './components/layout/AlignmentToolbar';
import { AutoLayoutPanel } from './components/layout/AutoLayoutPanel';
import { SnappingGuides, GuideLine } from './components/layout/SnappingGuides';
import { useLayoutStore } from './stores/useLayoutStore';

import { ComponentBrowser } from './components/design-system/ComponentBrowser';
import { AssetBrowser } from './components/assets/AssetBrowser';
import { TemplateBrowser } from './components/templates/TemplateBrowser';
import { HistoryPanel } from './components/history/HistoryPanel';
import { History } from 'lucide-react';

import { Template } from './types';

import { Library } from 'lucide-react';

import { Component as ComponentIcon } from 'lucide-react';

import React, { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  Cloud,
  ChevronDown,
  Undo2,
  Redo2,
  Search,
  Plus,
  Users2,
  Play,
  Share2,
  Download,
  LayoutGrid,\n  LayoutTemplate,
  Maximize2,
  HelpCircle,
  FolderOpen,
  Image as ImageIcon,
  Type,
  Palette,
  Sparkles,
  MousePointer,
  RotateCcw,
  Sparkle,
  History,
  Lock,
  Unlock,
  Trash2,
  Copy,
  Layers,
  ChevronRight,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Sparkle as StickerIcon,
  Sliders,
  Check,
  Eye,
  Settings
} from "lucide-react";

// Types
import { CanvasElement, PageData, ElementType } from "./types";

export default function EditorPage() {
  // Navigation & Sidebars
  const [sidebarTab, setSidebarTab] = useState<string>("elements");
  
  // Canvas Configuration / Page Management
  const [pages, setPages] = useState<PageData[]>([
    {
      id: "page-1",
      title: "Add page title",
      background: "#ffffff",
      elements: [
        {
          id: "element-welcome-text",
          type: "text",
          x: 182,
          y: 200,
          width: 500,
          height: 100,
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
        },
        {
          id: "element-welcome-sub",
          type: "text",
          x: 182,
          y: 310,
          width: 500,
          height: 60,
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
        }
      ],
    },
  ]);
  
  
  // Selection
  const { selectedIds, setSelectedIds } = useSelectionStore();
  const { registerComponent } = useComponentStore();

  
  // Dragging & Resizing States
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [draggedElementsStart, setDraggedElementsStart] = useState<{ [id: string]: { x: number; y: number; width: number; height: number } } | null>(null);
  const [resizingHandle, setResizingHandle] = useState<string | null>(null);
  
  // Zoom
  const [zoom, setZoom] = useState<number>(100);
  
  // Undo/Redo History
  const [history, setHistory] = useState<PageData[][]>([]);
  const [historyPointer, setHistoryPointer] = useState<number>(-1);
  
  // Inputs
  const [designTitle, setDesignTitle] = useState<string>("Untitled design");
  const [aiPrompt, setAiPrompt] = useState<string>("");
  const [aiGenerating, setAiGenerating] = useState<boolean>(false);
  const [isNotesOpen, setIsNotesOpen] = useState<boolean>(false);
  const [notesText, setNotesText] = useState<string>("");
  
  // Ref for canvas area bounding container (to calc relative mouse/pointer points)
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  
  // Save current pages state to history
  const pushToHistory = (newPages: PageData[]) => {
    const nextHistory = history.slice(0, historyPointer + 1);
    setHistory([...nextHistory, JSON.parse(JSON.stringify(newPages))]);
    setHistoryPointer(nextHistory.length);
  };
  
  // Initialize History
  useEffect(() => {
    if (history.length === 0) {
      setHistory([JSON.parse(JSON.stringify(pages))]);
      setHistoryPointer(0);
    }
  }, []);

  // Helper selectors
  
  const handleApplyTemplate = (template: Template) => {
    // Confirm before overwrite in a real app, but for now just apply
    const clonedPages = JSON.parse(JSON.stringify(template.pages));
    setPages(clonedPages);
    setActivePageIndex(0);
    
    setSelectedIds(new Set());
  };

  const activePage = pages[activePageIndex] || pages[0];
  const selectedElements = activePage?.elements.filter((el) => selectedIds.has(el.id)) || [];
  const singleSelectedElement = selectedElements.length === 1 ? selectedElements[0] : null;

  // Add elements
  const addText = (textValue = "Double-click to edit text", size = 24, fontStyle = "normal", weight = "normal") => {
    const newEl: CanvasElement = {
      id: `element-${Date.now()}`,
      type: "text",
      x: 200,
      y: 200,
      width: 320,
      height: 60,
      fill: "#000000",
      text: textValue,
      fontSize: size,
      fontFamily: "Inter",
      fontWeight: weight,
      fontStyle: fontStyle,
      textAlign: "center",
      opacity: 1,
      isLocked: false,
    };
    
    updatePages((prev) => {
      const copy = [...prev];
      copy[activePageIndex] = {
        ...copy[activePageIndex],
        elements: [...copy[activePageIndex].elements, newEl],
      };
      return copy;
    });
    setSelectedIds(new Set([newEl.id]));
  };

  const addShape = (shapeType: "rect" | "circle" | "triangle" | "arrow") => {
    const newEl: CanvasElement = {
      id: `element-${Date.now()}`,
      type: shapeType,
      x: 300,
      y: 200,
      width: 120,
      height: 120,
      fill: "#6e89f5",
      opacity: 1,
      isLocked: false,
    };
    
    updatePages((prev) => {
      const copy = [...prev];
      copy[activePageIndex] = {
        ...copy[activePageIndex],
        elements: [...copy[activePageIndex].elements, newEl],
      };
      return copy;
    });
    setSelectedIds(new Set([newEl.id]));
  };

  const addSticker = (svgPath: string, name: string) => {
    const newEl: CanvasElement = {
      id: `element-${Date.now()}`,
      type: "sticker",
      x: 300,
      y: 200,
      width: 100,
      height: 100,
      fill: "#e77b64",
      svgPath: svgPath,
      opacity: 1,
      isLocked: false,
    };
    updatePages((prev) => {
      const copy = [...prev];
      copy[activePageIndex] = {
        ...copy[activePageIndex],
        elements: [...copy[activePageIndex].elements, newEl],
      };
      return copy;
    });
    setSelectedIds(new Set([newEl.id]));
  };

  const addImage = (src: string) => {
    const newEl: CanvasElement = {
      id: `element-${Date.now()}`,
      type: "image",
      x: 250,
      y: 150,
      width: 250,
      height: 180,
      fill: "transparent",
      src: src,
      opacity: 1,
      isLocked: false,
    };
    updatePages((prev) => {
      const copy = [...prev];
      copy[activePageIndex] = {
        ...copy[activePageIndex],
        elements: [...copy[activePageIndex].elements, newEl],
      };
      return copy;
    });
    setSelectedIds(new Set([newEl.id]));
  };

  // Preset Colors
  const documentColors = ["#6e89f5", "#203019", "#ffffff", "#efa78e", "#f4da83", "#6a315f"];
  const defaultSolidColors = ["#000000", "#374151", "#6B7280", "#9CA3AF", "#E5E7EB", "#EF4444", "#F59E0B", "#10B981", "#3B82F6", "#6366F1", "#8B5CF6", "#EC4899"];
  const defaultGradientColors = [
    "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
    "linear-gradient(135deg, #10b981 0%, #3b82f6 100%)",
    "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
    "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)",
    "linear-gradient(135deg, #34d399 0%, #fbbf24 100%)",
  ];

  // Modify currently selected element property
  const updateSelectedElement = (property: Partial<CanvasElement>) => {
    if (selectedIds.size === 0) return;
    updatePages((prev) => {
      const copy = [...prev];
      copy[activePageIndex] = {
        ...copy[activePageIndex],
        elements: copy[activePageIndex].elements.map((el) => {
          if (selectedIds.has(el.id)) {
            return { ...el, ...property };
          }
          return el;
        }),
      };
      return copy;
    });
  };

  // Handle Background Color Change
  const updatePageBackground = (color: string) => {
    updatePages((prev) => {
      const copy = [...prev];
      copy[activePageIndex] = {
        ...copy[activePageIndex],
        background: color,
      };
      return copy;
    });
  };

  // Keyboard controls (Delete, Duplicate)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") {
        return;
      }
      if (e.key === "Delete" || e.key === "Backspace") {
        if (selectedIds.size > 0) {
          updatePages((prev) => {
            const copy = [...prev];
            copy[activePageIndex] = {
              ...copy[activePageIndex],
              elements: copy[activePageIndex].elements.filter((el) => !selectedIds.has(el.id)),
            };
            return copy;
          });
          setSelectedIds(new Set());
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "d") {
        e.preventDefault();
        if (selectedIds.size > 0) {
          updatePages((prev) => {
            const copy = [...prev];
            const elementsToDup = copy[activePageIndex].elements.filter((el) => selectedIds.has(el.id));
            const newElements = elementsToDup.map((el) => ({
              ...el,
              id: `element-${Date.now()}-${Math.random()}`,
              x: el.x + 20,
              y: el.y + 20,
            }));
            copy[activePageIndex] = {
              ...copy[activePageIndex],
              elements: [...copy[activePageIndex].elements, ...newElements],
            };
            setSelectedIds(new Set(newElements.map((el) => el.id)));
            return copy;
          });
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIds, activePageIndex]);

  // Pointer Interaction Logic (Drag & Resize)
  const handlePointerDown = (e: React.PointerEvent, elementId: string, handleName: string | null = null) => {
    e.stopPropagation();
    const el = activePage.elements.find((item) => item.id === elementId);
    if (!el || el.isLocked) return;

    if (!selectedIds.has(elementId) && !handleName) {
      setSelectedIds(new Set([elementId]));
    }

    setDragStart({ x: e.clientX, y: e.clientY });
    
    // Remember initial properties of all selected elements
    const initialStarts: { [id: string]: { x: number; y: number; width: number; height: number } } = {};
    activePage.elements.forEach((item) => {
      if (selectedIds.has(item.id) || item.id === elementId) {
        initialStarts[item.id] = { x: item.x, y: item.y, width: item.width, height: item.height };
      }
    });
    setDraggedElementsStart(initialStarts);

    if (handleName) {
      setResizingHandle(handleName);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragStart || !draggedElementsStart) return;

    const dx = (e.clientX - dragStart.x) * (100 / zoom);
    const dy = (e.clientY - dragStart.y) * (100 / zoom);

    updatePages((prev) => {
      const copy = [...prev];
      copy[activePageIndex] = {
        ...copy[activePageIndex],
        elements: copy[activePageIndex].elements.map((el) => {
          const start = draggedElementsStart[el.id];
          if (!start) return el;

          if (resizingHandle) {
            // Resize logic based on handle
            let newX = start.x;
            let newY = start.y;
            let newW = start.width;
            let newH = start.height;

            if (resizingHandle.includes("e")) newW = Math.max(20, start.width + dx);
            if (resizingHandle.includes("s")) newH = Math.max(20, start.height + dy);
            if (resizingHandle.includes("w")) {
              const prevW = start.width;
              newW = Math.max(20, start.width - dx);
              newX = start.x + (prevW - newW);
            }
            if (resizingHandle.includes("n")) {
              const prevH = start.height;
              newH = Math.max(20, start.height - dy);
              newY = start.y + (prevH - newH);
            }

            return {
              ...el,
              x: Math.round(newX),
              y: Math.round(newY),
              width: Math.round(newW),
              height: Math.round(newH),
            };
          } else {
            // Normal drag
            return {
              ...el,
              x: Math.round(start.x + dx),
              y: Math.round(start.y + dy),
            };
          }
        }),
      };
      return copy;
    });
  };

  const handlePointerUp = () => {
    setDragStart(null);
    setDraggedElementsStart(null);
    setResizingHandle(null);
  };

  // AI Image Mock Generator
  const generateImage = () => {
    if (!aiPrompt.trim()) return;
    setAiGenerating(true);
    setTimeout(() => {
      // Find matching keywords or fallback to a gorgeous general image
      const keyword = encodeURIComponent(aiPrompt.trim().toLowerCase());
      const imageUrl = `https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=500&auto=format&fit=crop&q=80&sig=${Math.floor(Math.random() * 1000)}`;
      
      const predefined: { [key: string]: string } = {
        cat: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&auto=format&fit=crop&q=80",
        castle: "https://images.unsplash.com/photo-1508849789987-4e5333c12b78?w=500&auto=format&fit=crop&q=80",
        anime: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&auto=format&fit=crop&q=80",
        forest: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&auto=format&fit=crop&q=80",
        mountain: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&auto=format&fit=crop&q=80",
      };

      let selectedSrc = imageUrl;
      for (const k in predefined) {
        if (keyword.includes(k)) {
          selectedSrc = predefined[k];
          break;
        }
      }

      addImage(selectedSrc);
      setAiGenerating(false);
    }, 1500);
  };

  // Sticker paths
  const stickers = [
    {
      name: "Starburst",
      path: "M 50 0 L 60 35 L 95 30 L 70 55 L 90 85 L 55 75 L 50 100 L 40 70 L 10 80 L 30 50 L 5 25 L 40 30 Z"
    },
    {
      name: "Thumbs Up",
      path: "M 20 80 H 30 V 45 H 20 Z M 65 45 C 65 35 55 35 55 25 C 55 10 45 5 40 5 H 35 L 35 25 L 28 42 V 80 H 60 C 65 80 70 70 70 65 L 68 55 C 72 52 72 45 65 45 Z"
    },
    {
      name: "Heart",
      path: "M 12,5 C 8,1.5 2,2.5 2,8 C 2,13 7.5,16.5 12,21 C 16.5,16.5 22,13 22,8 C 22,2.5 16,1.5 12,5 Z"
    },
    {
      name: "Speech Bubble",
      path: "M 20 10 H 80 C 85 10 90 15 90 20 V 60 C 90 65 85 70 80 70 H 40 L 20 85 V 70 H 20 C 15 70 10 65 10 60 V 20 C 10 15 15 10 20 10 Z"
    }
  ];

  return (
    <div 
      className="flex flex-col h-screen overflow-hidden bg-[#f4f7f6] select-none text-slate-800"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* 1. TOP HEADER BAR */}
      <header className="flex items-center justify-between h-[56px] bg-white border-b border-slate-200 px-4 shrink-0 z-20">
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={designTitle}
              onChange={(e) => setDesignTitle(e.target.value)}
              className="text-sm font-semibold text-slate-800 hover:bg-slate-100 focus:bg-white focus:ring-1 focus:ring-purple-600 outline-none px-2 py-1 rounded transition-all cursor-pointer w-48"
            />
            <div className="flex items-center text-slate-400">
              <Cloud className="w-4 h-4 mr-1 text-slate-300" />
              <span className="text-xs text-slate-400">Saved</span>
            </div>
          </div>
          
          <div className="h-4 w-[1px] bg-slate-200 mx-2" />
          
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors border border-purple-100">
            <Sparkles className="w-3.5 h-3.5" />
            Resize
            <ChevronDown className="w-3 h-3" />
          </button>

          <div className="flex items-center gap-1 ml-2">
            <button 
              onClick={undo}
              disabled={historyPointer <= 0}
              className="p-1.5 hover:bg-slate-100 rounded-md text-slate-600 disabled:opacity-35 disabled:hover:bg-transparent"
              title="Undo"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button 
              onClick={redo}
              disabled={historyPointer >= history.length - 1}
              className="p-1.5 hover:bg-slate-100 rounded-md text-slate-600 disabled:opacity-35 disabled:hover:bg-transparent"
              title="Redo"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Global Search Fonts & Elements */}
        <div className="flex-1 max-w-[400px] mx-4 relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search fonts, elements, templates..."
            className="w-full pl-9 pr-4 py-1.5 bg-slate-100 border border-transparent rounded-lg text-sm placeholder-slate-400 outline-none focus:bg-white focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all"
          />
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {/* Mock collaborator profile circle */}
          <div className="flex items-center -space-x-1.5">
            <div className="w-8 h-8 rounded-full border-2 border-white bg-amber-200 text-amber-800 flex items-center justify-center text-xs font-semibold shadow-sm">
              LK
            </div>
            <button className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 shadow-sm transition-all">
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors">
            <Sliders className="w-4 h-4" />
          </button>

          <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors border border-slate-200">
            <Play className="w-3.5 h-3.5 fill-slate-700" />
            Present
          </button>

          <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors border border-slate-200">
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>

          <button className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg shadow-sm transition-all">
            <Download className="w-3.5 h-3.5" />
            Download
          </button>
        </div>
      </header>

      {/* Main interface body */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* 2. SIDEBAR TAB ICON NAVIGATION */}
        <nav className="w-[72px] bg-slate-900 flex flex-col items-center py-3 gap-1 shrink-0 z-20 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
          {[
            { id: "design", label: "Templates", icon: LayoutTemplate },
            { id: "history", label: "History", icon: History },
            { id: "components", label: "Components", icon: ComponentIcon },
            { id: "layers", label: "Layers", icon: Layers },
            { id: "elements", label: "Elements", icon: LayoutGrid },
            { id: "text", label: "Text", icon: Type },
            { id: "brand", label: "Brand", icon: Settings },
            { id: "assets", label: "Assets", icon: Library },
            { id: "draw", label: "Draw", icon: MousePointer },
            { id: "projects", label: "Projects", icon: FolderOpen },
            { id: "apps", label: "Apps", icon: HelpCircle },
            { id: "magic", label: "Magic Media", icon: Sparkles },
          ].map((item) => {
            const IconComp = item.icon;
            const isActive = sidebarTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSidebarTab(item.id)}
                className={`flex flex-col items-center justify-center gap-1 w-full py-2 cursor-pointer transition-all ${
                  isActive ? "text-white bg-slate-800 border-l-4 border-purple-500" : "text-slate-400 hover:text-white"
                }`}
              >
                <IconComp className="w-5 h-5" />
                <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* 3. SIDEBAR DETAILS DRAWER */}
        <aside className="w-[300px] bg-white border-r border-slate-200 flex flex-col shrink-0 z-10 overflow-y-auto">
          {/* Header search bar */}
          <div className="p-4 border-b border-slate-100 flex flex-col gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder={`Search ${sidebarTab}...`}
                className="w-full pl-9 pr-4 py-2 bg-slate-100 border border-slate-200 rounded-lg text-sm placeholder-slate-400 outline-none focus:bg-white focus:border-purple-600 transition-all"
              />
            </div>
          </div>

          {/* Context content of current tab */}
          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-6">
            
            {sidebarTab === "design" && (<div className="absolute inset-0 z-20 bg-white"><TemplateBrowser onSelectTemplate={handleApplyTemplate} /></div>)}
            {sidebarTab === "history" && (<div className="absolute inset-0 z-20 bg-white"><HistoryPanel /></div>)}
            {sidebarTab === "layers" && (<LayerPanel />)}
            {sidebarTab === "components" && (<ComponentBrowser />)}
            {sidebarTab === "assets" && (<div className="absolute inset-0 z-20 bg-white"><AssetBrowser /></div>)}

            {/* ELEMENTS TAB */}
            {sidebarTab === "elements" && (
              <>
                {/* Recently Used */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Recently Used</h3>
                    <button className="text-xs text-purple-600 font-semibold hover:underline">See all</button>
                  </div>
                  <div className="grid grid-cols-4 gap-2.5">
                    {/* Rectangle recently used */}
                    <button 
                      onClick={() => addShape("rect")}
                      className="aspect-square bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center cursor-pointer transition-all group"
                    >
                      <div className="w-7 h-7 bg-slate-400 rounded-sm group-hover:scale-105 transition-transform" />
                    </button>
                    {/* Circle recently used */}
                    <button 
                      onClick={() => addShape("circle")}
                      className="aspect-square bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center cursor-pointer transition-all group"
                    >
                      <div className="w-7 h-7 bg-slate-400 rounded-full group-hover:scale-105 transition-transform" />
                    </button>
                    {/* Arrow recently used */}
                    <button 
                      onClick={() => addShape("arrow")}
                      className="aspect-square bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center cursor-pointer transition-all group"
                    >
                      <div className="w-6 h-6 border-b-2 border-r-2 border-slate-400 transform rotate-[315deg] group-hover:scale-105 transition-transform" />
                    </button>
                    {/* Premium gradient block */}
                    <button 
                      onClick={() => addShape("rect")}
                      className="aspect-square bg-gradient-to-tr from-purple-500 to-pink-500 rounded-lg flex items-center justify-center cursor-pointer transition-all hover:scale-105 shadow-sm"
                    />
                  </div>
                </div>

                {/* Shapes */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Shapes</h3>
                    <button className="text-xs text-purple-600 font-semibold hover:underline">See all</button>
                  </div>
                  <div className="grid grid-cols-4 gap-2.5">
                    {/* Rect outline */}
                    <button onClick={() => addShape("rect")} className="aspect-square bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center cursor-pointer transition-all">
                      <div className="w-7 h-7 border-2 border-slate-400 rounded-sm" />
                    </button>
                    {/* Circle outline */}
                    <button onClick={() => addShape("circle")} className="aspect-square bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center cursor-pointer transition-all">
                      <div className="w-7 h-7 border-2 border-slate-400 rounded-full" />
                    </button>
                    {/* Triangle outline */}
                    <button onClick={() => addShape("triangle")} className="aspect-square bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center cursor-pointer transition-all">
                      <div className="w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-b-[24px] border-b-slate-400" />
                    </button>
                    {/* Arrow outline */}
                    <button onClick={() => addShape("arrow")} className="aspect-square bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center cursor-pointer transition-all">
                      <div className="w-6 h-6 border-b-2 border-r-2 border-slate-400 transform rotate-[315deg]" />
                    </button>
                  </div>
                </div>

                {/* Graphics */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Graphics</h3>
                    <button className="text-xs text-purple-600 font-semibold hover:underline">See all</button>
                  </div>
                  <div className="grid grid-cols-4 gap-2.5">
                    <button onClick={() => addSticker(stickers[0].path, "Starburst")} className="aspect-square bg-purple-50 hover:bg-purple-100 border border-purple-100 rounded-lg flex items-center justify-center cursor-pointer transition-all">
                      <Sparkle className="w-7 h-7 text-purple-500 fill-purple-200" />
                    </button>
                    <button onClick={() => addSticker(stickers[2].path, "Heart")} className="aspect-square bg-pink-50 hover:bg-pink-100 border border-pink-100 rounded-lg flex items-center justify-center cursor-pointer transition-all">
                      <div className="w-7 h-7 text-pink-500 fill-pink-500">❤</div>
                    </button>
                    <button onClick={() => addShape("circle")} className="aspect-square bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center cursor-pointer overflow-hidden">
                      <div className="w-7 h-7 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full" />
                    </button>
                    <button onClick={() => addShape("rect")} className="aspect-square bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center cursor-pointer overflow-hidden">
                      <div className="w-7 h-5 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-sm" />
                    </button>
                  </div>
                </div>

                {/* AI image generator */}
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-100">
                  <h4 className="text-xs font-bold text-purple-900 mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                    AI Image Generator
                  </h4>
                  <p className="text-[11px] text-purple-700/80 mb-3">Describe any image you want to design, and place it instantly.</p>
                  
                  <div className="flex flex-col gap-2">
                    <input
                      type="text"
                      placeholder="e.g. A cute anime cat in forest"
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      className="px-2.5 py-1.5 text-xs bg-white border border-purple-200 rounded-lg outline-none focus:border-purple-600"
                    />
                    <button 
                      onClick={generateImage}
                      disabled={aiGenerating}
                      className="w-full py-1.5 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-all shadow-sm"
                    >
                      {aiGenerating ? "Generating..." : "+ Generate your own"}
                    </button>
                  </div>

                  <div className="mt-3 flex flex-col gap-2">
                    <button 
                      onClick={() => addImage("https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&auto=format&fit=crop&q=80")}
                      className="flex items-center gap-2 p-1.5 bg-white hover:bg-purple-100/50 rounded-lg text-left text-[11px] border border-purple-100/50 cursor-pointer"
                    >
                      <img src="https://images.unsplash.com/photo-1578632767115-351597cf2477?w=80&auto=format&fit=crop&q=60" className="w-9 h-9 rounded object-cover" />
                      <div>
                        <strong className="block text-slate-700">"A cute anime cat..."</strong>
                        <span className="text-[9px] text-slate-400">Click to add template</span>
                      </div>
                    </button>

                    <button 
                      onClick={() => addImage("https://images.unsplash.com/photo-1508849789987-4e5333c12b78?w=500&auto=format&fit=crop&q=80")}
                      className="flex items-center gap-2 p-1.5 bg-white hover:bg-purple-100/50 rounded-lg text-left text-[11px] border border-purple-100/50 cursor-pointer"
                    >
                      <img src="https://images.unsplash.com/photo-1508849789987-4e5333c12b78?w=80&auto=format&fit=crop&q=60" className="w-9 h-9 rounded object-cover" />
                      <div>
                        <strong className="block text-slate-700">"Gothic castle..."</strong>
                        <span className="text-[9px] text-slate-400">Click to add template</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Stickers */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Stickers</h3>
                    <button className="text-xs text-purple-600 font-semibold hover:underline">See all</button>
                  </div>
                  <div className="grid grid-cols-4 gap-2.5">
                    {stickers.map((s, idx) => (
                      <button
                        key={idx}
                        onClick={() => addSticker(s.path, s.name)}
                        className="aspect-square bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center cursor-pointer transition-all p-2"
                        title={s.name}
                      >
                        <svg viewBox="0 0 100 100" className="w-full h-full text-purple-600 fill-purple-100">
                          {s.name === "Heart" ? (
                            <path d={s.path} transform="scale(4) translate(1,1)" />
                          ) : (
                            <path d={s.path} />
                          )}
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* TEXT TAB */}
            {sidebarTab === "text" && (
              <div className="flex flex-col gap-4">
                <h3 className="text-sm font-bold text-slate-700">Add Text Elements</h3>
                
                <button
                  onClick={() => addText("Add a heading", 36, "normal", "bold")}
                  className="w-full py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-left px-4 cursor-pointer transition-all"
                >
                  <span className="text-xl font-bold block text-slate-800">Add a heading</span>
                </button>

                <button
                  onClick={() => addText("Add a subheading", 24, "normal", "semibold")}
                  className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-left px-4 cursor-pointer transition-all"
                >
                  <span className="text-base font-semibold block text-slate-700">Add a subheading</span>
                </button>

                <button
                  onClick={() => addText("Add body text", 16, "normal", "normal")}
                  className="w-full py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-left px-4 cursor-pointer transition-all"
                >
                  <span className="text-xs text-slate-500 block">Add body text</span>
                </button>

                <div className="h-[1px] bg-slate-100 my-2" />

                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Default Text Styles</h4>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => addText("Glow", 40, "normal", "bold")}
                    className="p-3 bg-purple-900 text-purple-200 rounded-lg font-bold text-center hover:scale-[1.02] transition-transform cursor-pointer"
                  >
                    Glow
                  </button>
                  <button 
                    onClick={() => addText("Elegant", 32, "italic", "normal")}
                    className="p-3 bg-amber-50 text-amber-800 rounded-lg italic font-serif text-center hover:scale-[1.02] transition-transform cursor-pointer"
                  >
                    Elegant
                  </button>
                </div>
              </div>
            )}

            {/* DESIGN / TEMPLATES TAB */}
            {sidebarTab === "design" && (
              <div className="flex flex-col gap-4">
                <h3 className="text-sm font-bold text-slate-700">Layout Templates</h3>
                <p className="text-xs text-slate-500">Pick a baseline layout to apply immediately to this page.</p>
                
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => {
                      updatePages((prev) => {
                        const copy = [...prev];
                        copy[activePageIndex].background = "#efa78e";
                        copy[activePageIndex].elements = [
                          { id: "e1", type: "text", x: 100, y: 150, width: 664, height: 80, fill: "#ffffff", text: "Mara & Theo", fontSize: 48, fontFamily: "Inter", fontWeight: "bold", opacity: 1, isLocked: false },
                          { id: "e2", type: "text", x: 100, y: 250, width: 664, height: 40, fill: "#ffffff", text: "are getting married!", fontSize: 24, fontFamily: "Inter", opacity: 0.9, isLocked: false }
                        ];
                        return copy;
                      });
                    }}
                    className="aspect-[4/3] rounded-lg bg-orange-100 border border-orange-200 flex flex-col justify-between p-3 hover:border-orange-400 transition-all text-left cursor-pointer"
                  >
                    <span className="text-[10px] font-bold text-orange-800 uppercase tracking-wider">Wedding</span>
                    <div>
                      <strong className="block text-sm text-orange-950 font-bold">Mara & Theo</strong>
                      <span className="text-[9px] text-orange-700">Minimal design</span>
                    </div>
                  </button>

                  <button 
                    onClick={() => {
                      updatePages((prev) => {
                        const copy = [...prev];
                        copy[activePageIndex].background = "#6e89f5";
                        copy[activePageIndex].elements = [
                          { id: "e1", type: "text", x: 100, y: 150, width: 664, height: 80, fill: "#ffffff", text: "SUMMER DINNER", fontSize: 44, fontFamily: "Inter", fontWeight: "bold", opacity: 1, isLocked: false },
                          { id: "e2", type: "text", x: 100, y: 250, width: 664, height: 40, fill: "#ffffff", text: "Under the stars", fontSize: 20, fontFamily: "Inter", opacity: 0.9, isLocked: false }
                        ];
                        return copy;
                      });
                    }}
                    className="aspect-[4/3] rounded-lg bg-blue-100 border border-blue-200 flex flex-col justify-between p-3 hover:border-blue-400 transition-all text-left cursor-pointer"
                  >
                    <span className="text-[10px] font-bold text-blue-800 uppercase tracking-wider">Dinner Party</span>
                    <div>
                      <strong className="block text-sm text-blue-950 font-bold">Summer Table</strong>
                      <span className="text-[9px] text-blue-700">Clean palette</span>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* DRAW TAB */}
            {sidebarTab === "draw" && (
              <div className="flex flex-col gap-4">
                <h3 className="text-sm font-bold text-slate-700">Draw Tools</h3>
                <p className="text-xs text-slate-500">Enable brush tools or freehand drawing (mocked).</p>
                <div className="grid grid-cols-2 gap-2">
                  <button className="p-3 bg-purple-50 border-2 border-purple-500 text-purple-900 rounded-lg flex flex-col items-center gap-1.5 cursor-pointer">
                    <MousePointer className="w-5 h-5 text-purple-600" />
                    <span className="text-xs font-semibold">Select Mode</span>
                  </button>
                  <button onClick={() => addShape("arrow")} className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg flex flex-col items-center gap-1.5 cursor-pointer">
                    <Sparkle className="w-5 h-5 text-slate-600" />
                    <span className="text-xs font-semibold">Draw Pen</span>
                  </button>
                </div>
              </div>
            )}

            {/* FALLBACK TABS */}
            {!["elements", "text", "design", "draw"].includes(sidebarTab) && (
              <div className="flex flex-col items-center justify-center py-12 text-center text-slate-400">
                <FolderOpen className="w-12 h-12 mb-3 text-slate-300" />
                <h3 className="text-sm font-semibold text-slate-600 mb-1">{sidebarTab.toUpperCase()} Panel</h3>
                <p className="text-xs px-4">Integrations for {sidebarTab} are ready for connection.</p>
              </div>
            )}
            
          </div>
        </aside>

        {/* 4. MAIN CANVAS WORKSPACE (WITH TOOLBAR ON TOP) */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          
          {/* TOP DYNAMIC PROPERTY TOOLBAR */}
          <div className="h-[48px] bg-white border-b border-slate-200 flex items-center px-4 justify-between shrink-0 z-10 select-none">
            {selectedIds.size > 0 ? (
              <div className="flex items-center gap-1">
                {singleSelectedElement && singleSelectedElement.type === "text" && (
                  <>
                    {/* Font Family selector */}
                    <div className="relative">
                      <select 
                        value={singleSelectedElement.fontFamily || "Inter"}
                        onChange={(e) => updateSelectedElement({ fontFamily: e.target.value })}
                        className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border-0 outline-none cursor-pointer"
                      >
                        <option value="Inter">Inter</option>
                        <option value="Georgia">Georgia</option>
                        <option value="Courier New">Courier New</option>
                        <option value="Arial">Arial</option>
                      </select>
                    </div>

                    <div className="h-4 w-[1px] bg-slate-200 mx-1" />

                    {/* Font Size controls */}
                    <div className="flex items-center bg-slate-100 rounded-lg px-1.5 py-0.5">
                      <button 
                        onClick={() => updateSelectedElement({ fontSize: Math.max(8, (singleSelectedElement.fontSize || 16) - 2) })}
                        className="p-1 hover:bg-slate-200 rounded text-slate-600 font-bold text-xs w-5 h-5 flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-bold text-slate-700 min-w-[24px] text-center">
                        {singleSelectedElement.fontSize || 16}
                      </span>
                      <button 
                        onClick={() => updateSelectedElement({ fontSize: (singleSelectedElement.fontSize || 16) + 2 })}
                        className="p-1 hover:bg-slate-200 rounded text-slate-600 font-bold text-xs w-5 h-5 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>

                    <div className="h-4 w-[1px] bg-slate-200 mx-1" />

                    {/* Bold, Italic, Underline */}
                    <button 
                      onClick={() => updateSelectedElement({ fontWeight: singleSelectedElement.fontWeight === "bold" ? "normal" : "bold" })}
                      className={`p-1.5 rounded-md transition-colors ${
                        singleSelectedElement.fontWeight === "bold" ? "bg-slate-200 text-slate-900" : "hover:bg-slate-100 text-slate-600"
                      }`}
                      title="Bold"
                    >
                      <Bold className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => updateSelectedElement({ fontStyle: singleSelectedElement.fontStyle === "italic" ? "normal" : "italic" })}
                      className={`p-1.5 rounded-md transition-colors ${
                        singleSelectedElement.fontStyle === "italic" ? "bg-slate-200 text-slate-900" : "hover:bg-slate-100 text-slate-600"
                      }`}
                      title="Italic"
                    >
                      <Italic className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => updateSelectedElement({ textDecoration: singleSelectedElement.textDecoration === "underline" ? "none" : "underline" })}
                      className={`p-1.5 rounded-md transition-colors ${
                        singleSelectedElement.textDecoration === "underline" ? "bg-slate-200 text-slate-900" : "hover:bg-slate-100 text-slate-600"
                      }`}
                      title="Underline"
                    >
                      <Underline className="w-4 h-4" />
                    </button>

                    <div className="h-4 w-[1px] bg-slate-200 mx-1" />

                    {/* Alignment */}
                    <button 
                      onClick={() => {
                        const aligns: ("left" | "center" | "right")[] = ["left", "center", "right"];
                        const currentIdx = aligns.indexOf(singleSelectedElement.textAlign || "left");
                        const nextAlign = aligns[(currentIdx + 1) % aligns.length];
                        updateSelectedElement({ textAlign: nextAlign });
                      }}
                      className="p-1.5 hover:bg-slate-100 rounded-md text-slate-600"
                      title="Alignment"
                    >
                      {singleSelectedElement.textAlign === "left" && <AlignLeft className="w-4 h-4" />}
                      {(singleSelectedElement.textAlign === "center" || !singleSelectedElement.textAlign) && <AlignCenter className="w-4 h-4" />}
                      {singleSelectedElement.textAlign === "right" && <AlignRight className="w-4 h-4" />}
                    </button>
                  </>
                )}

                {/* Color Selector */}
                <button 
                  className="flex items-center gap-1.5 px-2.5 py-1.5 hover:bg-slate-100 rounded-lg text-xs font-semibold text-slate-700"
                  title="Element Fill Color"
                >
                  <span 
                    className="w-4 h-4 rounded-sm border border-slate-300 block" 
                    style={{ background: singleSelectedElement?.fill || "#000000" }} 
                  />
                  Color
                </button>

                <div className="h-4 w-[1px] bg-slate-200 mx-1" />

                {/* Transparency slider */}
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-500">Opacity</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={singleSelectedElement?.opacity ?? 1}
                    onChange={(e) => updateSelectedElement({ opacity: parseFloat(e.target.value) })}
                    className="w-16 accent-purple-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                  />
                </div>

                <div className="h-4 w-[1px] bg-slate-200 mx-1" />

                {/* Lock button */}
                <button 
                  onClick={() => updateSelectedElement({ isLocked: !singleSelectedElement?.isLocked })}
                  className={`p-1.5 rounded-md transition-colors ${
                    singleSelectedElement?.isLocked ? "bg-red-50 text-red-600 hover:bg-red-100" : "hover:bg-slate-100 text-slate-600"
                  }`}
                  title={singleSelectedElement?.isLocked ? "Unlock Element" : "Lock Element"}
                >
                  {singleSelectedElement?.isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                </button>

                {/* Trash/Delete */}
                <button 
                  onClick={() => {
                    updatePages((prev) => {
                      const copy = [...prev];
                      copy[activePageIndex] = {
                        ...copy[activePageIndex],
                        elements: copy[activePageIndex].elements.filter((el) => !selectedIds.has(el.id)),
                      };
                      return copy;
                    });
                    setSelectedIds(new Set());
                  }}
                  className="p-1.5 hover:bg-red-50 hover:text-red-600 rounded-md text-slate-600 transition-colors"
                  title="Delete Element"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="text-xs text-slate-400 italic">Select any item on canvas to edit its properties.</div>
            )}

            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                <Layers className="w-4 h-4" />
                Position
              </button>
            </div>
          </div>

          {/* RULERS + ACTIVE CANVAS INNER CONTAINER */}
          <div 
            ref={canvasContainerRef}
            className="flex-1 overflow-auto bg-slate-100 flex items-start justify-start p-12 relative scrollbar-thin"
          >
            {/* HORIZONTAL RULER */}
            <div className="absolute top-0 left-0 right-0 h-[24px] bg-white border-b border-slate-200 z-10 flex items-center select-none overflow-hidden pl-[24px]">
              {Array.from({ length: 15 }).map((_, i) => (
                <div 
                  key={i} 
                  className="shrink-0 flex items-end border-l border-slate-200 h-full relative"
                  style={{ width: `${100 * (zoom / 100)}px` }}
                >
                  <span className="absolute bottom-0.5 left-1 text-[9px] text-slate-400 font-medium">
                    {i * 100}
                  </span>
                </div>
              ))}
            </div>

            {/* VERTICAL RULER */}
            <div className="absolute top-0 left-0 bottom-0 w-[24px] bg-white border-r border-slate-200 z-10 flex flex-col items-center select-none overflow-hidden pt-[24px]">
              {Array.from({ length: 12 }).map((_, i) => (
                <div 
                  key={i} 
                  className="shrink-0 flex items-end justify-end border-t border-slate-200 w-full relative"
                  style={{ height: `${100 * (zoom / 100)}px` }}
                >
                  <span className="absolute right-0.5 bottom-1 text-[9px] text-slate-400 font-medium transform rotate-[270deg] origin-bottom-right">
                    {i * 100}
                  </span>
                </div>
              ))}
            </div>

            {/* WORKSPACE ELEMENT CANVAS */}
            <div className="relative mt-6 ml-6 transition-transform origin-top-left" style={{ transform: `scale(${zoom / 100})` }}>
              {/* Outer Shadowed page board */}
              <div 
                className="bg-white relative shadow-xl rounded border border-slate-200/80 transition-all select-none overflow-hidden"
                style={{
                  width: "864px",
                  height: "612px",
                  background: activePage.background,
                }}
                onClick={(e) => {
                  // Click on canvas background clears selection
                  if (e.target === e.currentTarget) {
                    setSelectedIds(new Set());
                  }
                }}
              >
                {/* Element list */}
                <SnappingGuides guides={activeGuides} canvasWidth={864} canvasHeight={612} zoom={zoom} />
                {activePage.elements.map((el) => {
                  const isSelected = selectedIds.has(el.id);
                  
                  return (
                    <div
                      key={el.id}
                      style={{
                        position: "absolute",
                        left: `${el.x}px`,
                        top: `${el.y}px`,
                        width: `${el.width}px`,
                        height: `${el.height}px`,
                        opacity: el.opacity,
                        zIndex: isSelected ? 50 : 10,
                      }}
                      onPointerDown={(e) => handlePointerDown(e, el.id)}
                      className={`group select-none ${
                        isSelected 
                          ? "ring-2 ring-purple-600" 
                          : "hover:outline-dashed hover:outline-2 hover:outline-purple-400"
                      }`}
                    >
                      {/* Interactive handlers if selected and not locked */}
                      {isSelected && !el.isLocked && (
                        <>
                          {/* Corner handles */}
                          <div 
                            className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-purple-600 rounded-full cursor-nwse-resize z-20"
                            onPointerDown={(e) => handlePointerDown(e, el.id, "nw")}
                          />
                          <div 
                            className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-purple-600 rounded-full cursor-nesw-resize z-20"
                            onPointerDown={(e) => handlePointerDown(e, el.id, "ne")}
                          />
                          <div 
                            className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-purple-600 rounded-full cursor-nesw-resize z-20"
                            onPointerDown={(e) => handlePointerDown(e, el.id, "sw")}
                          />
                          <div 
                            className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-purple-600 rounded-full cursor-nwse-resize z-20"
                            onPointerDown={(e) => handlePointerDown(e, el.id, "se")}
                          />
                          {/* Edge handles */}
                          <div 
                            className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2 h-4 bg-white border border-purple-600 rounded-sm cursor-ew-resize z-20"
                            onPointerDown={(e) => handlePointerDown(e, el.id, "w")}
                          />
                          <div 
                            className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2 h-4 bg-white border border-purple-600 rounded-sm cursor-ew-resize z-20"
                            onPointerDown={(e) => handlePointerDown(e, el.id, "e")}
                          />
                          <div 
                            className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-4 h-2 bg-white border border-purple-600 rounded-sm cursor-ns-resize z-20"
                            onPointerDown={(e) => handlePointerDown(e, el.id, "n")}
                          />
                          <div 
                            className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-2 bg-white border border-purple-600 rounded-sm cursor-ns-resize z-20"
                            onPointerDown={(e) => handlePointerDown(e, el.id, "s")}
                          />
                        </>
                      )}

                      {/* Elements rendering */}
                      {el.type === "text" && (
                        <textarea
                          value={el.text || ""}
                          onChange={(e) => updateSelectedElement({ text: e.target.value })}
                          disabled={el.isLocked}
                          className="w-full h-full bg-transparent resize-none border-0 outline-none text-slate-800 p-1 block leading-normal overflow-hidden select-text"
                          style={{
                            color: el.fill,
                            fontSize: `${el.fontSize || 16}px`,
                            fontFamily: el.fontFamily || "Inter",
                            fontWeight: el.fontWeight || "normal",
                            fontStyle: el.fontStyle || "normal",
                            textDecoration: el.textDecoration || "none",
                            textAlign: el.textAlign || "center",
                          }}
                        />
                      )}

                      {el.type === "rect" && (
                        <div 
                          className="w-full h-full" 
                          style={{ backgroundColor: el.fill, borderRadius: "4px" }}
                        />
                      )}

                      {el.type === "circle" && (
                        <div 
                          className="w-full h-full rounded-full" 
                          style={{ backgroundColor: el.fill }}
                        />
                      )}

                      {el.type === "triangle" && (
                        <div 
                          className="w-full h-full"
                          style={{
                            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                            backgroundColor: el.fill,
                          }}
                        />
                      )}

                      {el.type === "arrow" && (
                        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
                          <line x1="10" y1="50" x2="80" y2="50" stroke={el.fill} strokeWidth="8" strokeLinecap="round" />
                          <polygon points="75,30 95,50 75,70" fill={el.fill} />
                        </svg>
                      )}

                      {el.type === "sticker" && el.svgPath && (
                        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
                          <path d={el.svgPath} fill={el.fill} />
                        </svg>
                      )}

                      {el.type === "image" && el.src && (
                        <img 
                          src={el.src} 
                          alt="Canvas artwork" 
                          className="w-full h-full object-cover select-none pointer-events-none"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Canvas Add Button */}
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-14 flex items-center justify-center">
                <button 
                  onClick={() => {
                    const newPageId = `page-${Date.now()}`;
                    updatePages((prev) => [
                      ...prev,
                      {
                        id: newPageId,
                        title: "Add page title",
                        background: "#ffffff",
                        elements: [],
                      }
                    ]);
                    setActivePageIndex(pages.length);
                  }}
                  className="flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 shadow-sm cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Add page
                </button>
              </div>
            </div>
          </div>

          {/* LOWER THUMBNAIL PAGES NAVIGATOR */}
          <div className="h-[96px] bg-white border-t border-slate-200 flex items-center px-6 gap-3 overflow-x-auto shrink-0 select-none">
            {pages.map((p, idx) => (
              <div 
                key={p.id}
                onClick={() => setActivePageIndex(idx)}
                className={`relative flex-shrink-0 w-[112px] h-[68px] rounded-lg border-2 p-1 cursor-pointer transition-all ${
                  activePageIndex === idx ? "border-purple-600 bg-purple-50/20" : "border-slate-200 hover:border-slate-300 bg-slate-50"
                }`}
              >
                <div className="w-full h-full rounded border border-slate-100 flex items-center justify-center text-[10px] text-slate-400 font-bold overflow-hidden" style={{ background: p.background }}>
                  {p.elements.length > 0 ? `${p.elements.length} elements` : "Empty page"}
                </div>
                <span className="absolute bottom-1.5 left-2 bg-slate-900/60 text-white font-bold rounded-sm px-1.5 py-0.5 text-[8px]">
                  {idx + 1}
                </span>
                
                {/* Delete page option if more than 1 page */}
                {pages.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      updatePages((prev) => prev.filter((_, i) => i !== idx));
                      setActivePageIndex(Math.max(0, idx - 1));
                    }}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-white shadow border border-slate-200 text-slate-400 hover:text-red-500 rounded-full flex items-center justify-center hover:scale-105"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            
            <button 
              onClick={() => {
                const newPageId = `page-${Date.now()}`;
                updatePages((prev) => [
                  ...prev,
                  {
                    id: newPageId,
                    title: "Add page title",
                    background: "#ffffff",
                    elements: [],
                  }
                ]);
                setActivePageIndex(pages.length);
              }}
              className="w-[112px] h-[68px] border-2 border-dashed border-slate-300 hover:border-slate-400 rounded-lg flex flex-col items-center justify-center gap-1.5 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="text-[10px] font-bold">New Page</span>
            </button>
          </div>
        </main>

        {/* 5. RIGHT SIDEBAR DESIGN DETAILS PANEL */}
        <aside className="w-[280px] bg-white border-l border-slate-200 flex flex-col shrink-0 z-10 overflow-y-auto">
          {/* Tabs */}
          <div className="flex border-b border-slate-200">
            <button className="flex-1 py-3 text-xs font-bold border-b-2 border-purple-600 text-purple-600 text-center">Design</button>
            <button className="flex-1 py-3 text-xs font-bold text-slate-400 hover:text-slate-600 text-center">Background</button>
          </div>

          <div className="p-4 flex flex-col gap-6">
            <AlignmentToolbar />
            <AutoLayoutPanel />
            {/* Page Background block */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Page</h3>
              <div className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={activePage.background.startsWith("linear") ? "#ffffff" : activePage.background}
                    onChange={(e) => updatePageBackground(e.target.value)}
                    className="w-8 h-8 rounded-lg border border-slate-300 cursor-pointer p-0 overflow-hidden bg-transparent"
                  />
                  <div>
                    <strong className="block text-xs font-bold text-slate-700">Canvas Color</strong>
                    <span className="text-[10px] text-slate-400 uppercase">{activePage.background.startsWith("linear") ? "Gradient" : activePage.background}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Document Colors */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Document colors</h3>
                <button className="text-xs text-slate-400 hover:text-slate-600">Edit</button>
              </div>
              <div className="grid grid-cols-6 gap-2">
                <button className="aspect-square rounded border border-slate-200 bg-conic-rainbow flex items-center justify-center cursor-pointer hover:scale-105 transition-transform" />
                {documentColors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (selectedIds.size > 0) {
                        updateSelectedElement({ fill: color });
                      } else {
                        updatePageBackground(color);
                      }
                    }}
                    className="aspect-square rounded border border-slate-200 cursor-pointer hover:scale-105 transition-transform"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Brand Kit colors */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Brand Kit</h3>
                <button className="text-xs text-purple-600 font-semibold hover:underline">Edit</button>
              </div>
              <button 
                onClick={() => updatePageBackground("#fbf8ef")}
                className="w-full py-2 border border-dashed border-slate-300 hover:border-slate-400 rounded-xl text-center text-xs font-semibold text-slate-500 cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                Add your brand colors
              </button>
            </div>

            {/* Default Solid Colors */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Default colors</h3>
              <div className="grid grid-cols-6 gap-2">
                {defaultSolidColors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (selectedIds.size > 0) {
                        updateSelectedElement({ fill: color });
                      } else {
                        updatePageBackground(color);
                      }
                    }}
                    className="aspect-square rounded border border-slate-200 cursor-pointer hover:scale-105 transition-transform"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Gradients */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Gradients</h3>
              <div className="grid grid-cols-5 gap-2">
                {defaultGradientColors.map((gradient, idx) => (
                  <button
                    key={idx}
                    onClick={() => updatePageBackground(gradient)}
                    className="aspect-square rounded border border-slate-200 cursor-pointer hover:scale-105 transition-transform"
                    style={{ backgroundImage: gradient }}
                  />
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* 6. BOTTOM STATUS / FOOTER BAR */}
      <ExportDialog />
      <AIWorkspacePanel />
      <CommentsDrawer />
      <ShareDialog />
      <PresentationPlayer />
      <PresenterView />
      <footer className="h-[40px] bg-white border-t border-slate-200 flex items-center justify-between px-4 shrink-0 z-20 text-slate-500 text-xs select-none">
        <div className="flex items-center gap-4">
          <span className="font-semibold text-slate-700">Page {activePageIndex + 1} of {pages.length}</span>
          <span className="text-slate-300">|</span>
          <span className="font-medium">864 x 612 px</span>
          <span className="text-slate-300">|</span>
          
          <button 
            onClick={() => setIsNotesOpen(!isNotesOpen)}
            className={`flex items-center gap-1 font-semibold ${isNotesOpen ? "text-purple-600" : "text-slate-600 hover:text-slate-800"}`}
          >
            Notes
          </button>
          
          <button className="flex items-center gap-1 font-semibold text-slate-600 hover:text-slate-800">
            Timer
          </button>
        </div>

        {/* Notes drawer popup if open */}
        {isNotesOpen && (
          <div className="absolute bottom-[40px] left-4 w-[320px] bg-white border border-slate-200 rounded-t-lg shadow-2xl p-3 z-50 flex flex-col gap-2">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="font-bold text-slate-700">Presenter Notes</span>
              <button onClick={() => setIsNotesOpen(false)} className="text-slate-400 hover:text-slate-600 text-sm font-bold">×</button>
            </div>
            <textarea
              placeholder="Type your slide notes here..."
              value={activePage.notes || ''}
              onChange={(e) => {
                updatePages(prev => {
                  const copy = [...prev];
                  copy[activePageIndex] = { ...copy[activePageIndex], notes: e.target.value };
                  return copy;
                }, 'Update Notes');
              }}
              className="w-full h-24 p-2 text-xs border border-slate-200 rounded outline-none focus:border-purple-600 resize-none"
            />
          </div>
        )}

        {/* Right side zoom & layout controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-400">{zoom}%</span>
            <input
              type="range"
              min="50"
              max="200"
              value={zoom}
              onChange={(e) => setZoom(parseInt(e.target.value))}
              className="w-24 accent-purple-600 cursor-pointer h-1 bg-slate-200 rounded-lg appearance-none"
            />
          </div>
          
          <span className="text-slate-300">|</span>
          
          <button className="p-1 hover:bg-slate-100 rounded text-slate-600" title="Grid View">
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button 
            onClick={() => {
              if (zoom === 100) setZoom(150);
              else setZoom(100);
            }} 
            className="p-1 hover:bg-slate-100 rounded text-slate-600" 
            title="Present Fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <button className="p-1 hover:bg-slate-100 rounded text-slate-600" title="Help">
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}
