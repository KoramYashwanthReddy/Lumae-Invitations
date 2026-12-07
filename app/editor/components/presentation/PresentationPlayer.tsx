import React, { useEffect, useState, useRef } from 'react';
import { usePresentationStore } from '../../stores/usePresentationStore';
import { useDocumentStore } from '../../stores/useDocumentStore';
import { SlideRenderer } from './SlideRenderer';
import { Maximize, X } from 'lucide-react';

export function PresentationPlayer() {
  const { isPlaying, mode, currentIndex, isBlackScreen, nextSlide, prevSlide, exitPresentation, toggleBlackScreen } = usePresentationStore();
  const { documents, activeDocumentId } = useDocumentStore();
  
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const activeDoc = documents.find(d => d.id === activeDocumentId);

  useEffect(() => {
    if (!isPlaying) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeDoc) return;
      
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
        case 'b':
        case 'B':
          toggleBlackScreen();
          break;
        case 'Home':
          usePresentationStore.getState().goToSlide(0);
          break;
        case 'End':
          usePresentationStore.getState().goToSlide(activeDoc.pages.length - 1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, activeDoc, nextSlide, prevSlide, exitPresentation, toggleBlackScreen]);

  useEffect(() => {
    // Calculate scale to fit the window while maintaining 864x612 aspect ratio
    const handleResize = () => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      const scaleX = clientWidth / 864;
      const scaleY = clientHeight / 612;
      setScale(Math.min(scaleX, scaleY) * 0.95); // 95% to leave a tiny margin
    };

    if (isPlaying) {
      handleResize();
      window.addEventListener('resize', handleResize);
    }
    return () => window.removeEventListener('resize', handleResize);
  }, [isPlaying]);

  if (!isPlaying || !activeDoc) return null;
  if (mode !== 'standard') return null; // Standard mode handled here, presenter view handled separately

  const currentPage = activeDoc.pages[currentIndex];

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
    >
      {/* Black screen toggle */}
      <div 
        className={`absolute inset-0 z-10 bg-black transition-opacity duration-300 ${isBlackScreen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
      />

      {/* Slide Container */}
      <div 
        className="transition-transform duration-300"
        style={{ width: 864 * scale, height: 612 * scale }}
      >
        {currentPage && <SlideRenderer page={currentPage} scale={scale} />}
      </div>
      
      {/* Invisible click targets for navigation */}
      <div className="absolute inset-y-0 left-0 w-1/3 z-20 cursor-w-resize" onClick={() => prevSlide()} />
      <div className="absolute inset-y-0 right-0 w-1/3 z-20 cursor-e-resize" onClick={() => nextSlide(activeDoc.pages.length)} />

      {/* Floating Toolbar (hover only) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 bg-slate-900/80 backdrop-blur px-6 py-3 rounded-full opacity-0 hover:opacity-100 transition-opacity text-white">
        <span className="text-sm font-semibold">{currentIndex + 1} / {activeDoc.pages.length}</span>
        <div className="w-[1px] h-4 bg-slate-700" />
        <button onClick={toggleBlackScreen} className="text-xs hover:text-purple-400 font-medium">
          {isBlackScreen ? 'Resume' : 'Blackout (B)'}
        </button>
        <div className="w-[1px] h-4 bg-slate-700" />
        <button onClick={exitPresentation} className="flex items-center gap-1 text-xs hover:text-red-400 font-medium">
          <X className="w-4 h-4" /> Exit
        </button>
      </div>
    </div>
  );
}
