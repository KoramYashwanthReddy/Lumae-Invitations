import React, { useEffect, useState } from 'react';
import { usePresentationStore } from '../../stores/usePresentationStore';
import { useDocumentStore } from '../../stores/useDocumentStore';
import { SlideRenderer } from './SlideRenderer';
import { Play, Pause, RotateCcw, X, Edit3, MonitorPlay } from 'lucide-react';

export function PresenterView() {
  const { isPlaying, mode, currentIndex, nextSlide, prevSlide, exitPresentation, toggleBlackScreen, isBlackScreen } = usePresentationStore();
  const { documents, activeDocumentId, updatePages } = useDocumentStore();
  
  const [elapsed, setElapsed] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [localNotes, setLocalNotes] = useState('');

  const activeDoc = documents.find(d => d.id === activeDocumentId);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && mode === 'presenter' && isTimerRunning) {
      interval = setInterval(() => setElapsed(e => e + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, mode, isTimerRunning]);

  useEffect(() => {
    // Sync local notes state when slide changes
    if (activeDoc && activeDoc.pages[currentIndex]) {
      setLocalNotes(activeDoc.pages[currentIndex].notes || '');
    }
  }, [currentIndex, activeDoc]);

  useEffect(() => {
    if (!isPlaying) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeDoc) return;
      if (e.target instanceof HTMLTextAreaElement) return; // don't trigger while typing notes
      
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
        case 'Enter':
          nextSlide(activeDoc.pages.length);
          break;
        case 'ArrowLeft':
        case 'Backspace':
          prevSlide();
          break;
        case 'Escape':
          exitPresentation();
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, activeDoc, nextSlide, prevSlide, exitPresentation]);

  if (!isPlaying || mode !== 'presenter' || !activeDoc) return null;

  const currentSlide = activeDoc.pages[currentIndex];
  const nextSlideData = activeDoc.pages[currentIndex + 1];

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    const h = Math.floor(secs / 3600);
    if (h > 0) return `${h}:${m}:${s}`;
    return `${m}:${s}`;
  };

  const saveNotes = (val: string) => {
    setLocalNotes(val);
    updatePages(pages => {
      const copy = [...pages];
      copy[currentIndex] = { ...copy[currentIndex], notes: val };
      return copy;
    }, 'Update Speaker Notes');
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900 flex flex-col font-sans">
      
      {/* Header */}
      <div className="h-14 border-b border-slate-800 flex items-center justify-between px-6 shrink-0 bg-slate-900 text-slate-300">
        <div className="flex items-center gap-4">
          <MonitorPlay className="w-5 h-5 text-purple-500" />
          <span className="font-bold text-white">Presenter View</span>
          <span className="text-slate-500">|</span>
          <span className="text-sm font-medium">{activeDoc.title}</span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xl font-bold text-white w-20 text-center">{formatTime(elapsed)}</span>
            <button onClick={() => setIsTimerRunning(!isTimerRunning)} className="p-1.5 hover:bg-slate-800 rounded-md">
              {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button onClick={() => setElapsed(0)} className="p-1.5 hover:bg-slate-800 rounded-md" title="Reset Timer">
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
          
          <button 
            onClick={exitPresentation}
            className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg text-sm font-bold transition-colors"
          >
            <X className="w-4 h-4" /> Exit
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="flex-1 flex gap-4 p-4 overflow-hidden">
        
        {/* Left Column: Current Slide */}
        <div className="flex-[2] flex flex-col gap-2">
          <div className="flex items-center justify-between px-2 text-sm">
            <span className="font-semibold text-white">Current Slide ({currentIndex + 1} / {activeDoc.pages.length})</span>
          </div>
          <div className="flex-1 bg-black rounded-xl border border-slate-800 flex items-center justify-center p-4 relative overflow-hidden group">
            {/* Using a fixed scale based on the available area approx. We'll use 0.9 for a standard 1080p screen presenter view left col */}
            <SlideRenderer page={currentSlide} scale={0.8} />
            
            {/* Presenter controls overlay */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-slate-900/90 backdrop-blur border border-slate-700 px-2 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={prevSlide} className="px-3 py-1 text-xs text-white hover:bg-slate-800 rounded font-medium">Previous</button>
              <div className="w-[1px] h-4 bg-slate-700" />
              <button onClick={toggleBlackScreen} className="px-3 py-1 text-xs text-white hover:bg-slate-800 rounded font-medium">{isBlackScreen ? 'Resume' : 'Blackout'}</button>
              <div className="w-[1px] h-4 bg-slate-700" />
              <button onClick={() => nextSlide(activeDoc.pages.length)} className="px-3 py-1 text-xs text-white hover:bg-slate-800 rounded font-medium">Next</button>
            </div>
          </div>
        </div>

        {/* Right Column: Next Slide & Notes */}
        <div className="flex-1 flex flex-col gap-4 min-w-[300px]">
          
          <div className="flex flex-col gap-2 shrink-0">
            <span className="font-semibold text-slate-400 text-sm px-2">Up Next</span>
            <div className="h-[200px] bg-black rounded-xl border border-slate-800 flex items-center justify-center overflow-hidden">
              {nextSlideData ? (
                <SlideRenderer page={nextSlideData} scale={0.3} />
              ) : (
                <span className="text-slate-600 text-sm font-medium">End of Presentation</span>
              )}
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-2">
            <div className="flex items-center justify-between px-2">
              <span className="font-semibold text-slate-400 text-sm flex items-center gap-2">
                <Edit3 className="w-4 h-4" /> Speaker Notes
              </span>
            </div>
            <textarea 
              value={localNotes}
              onChange={(e) => saveNotes(e.target.value)}
              placeholder="Click to add speaker notes for this slide..."
              className="flex-1 w-full bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-white placeholder:text-slate-600 outline-none focus:border-purple-500 focus:bg-slate-800 resize-none leading-relaxed text-lg"
            />
          </div>
          
        </div>

      </div>
    </div>
  );
}
