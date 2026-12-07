import React from 'react';
import { PageData } from '../../types';
import { CanvasElement } from '../canvas/CanvasElement'; // Assuming we have this, wait, CanvasElement in the editor was drawn manually. Let's just render the elements.

interface SlideRendererProps {
  page: PageData;
  scale?: number;
}

export function SlideRenderer({ page, scale = 1 }: SlideRendererProps) {
  // A clean, read-only renderer for the slide
  const width = 864;
  const height = 612;

  const bgStyle = page.background.startsWith("linear-gradient")
    ? { backgroundImage: page.background }
    : { backgroundColor: page.background };

  return (
    <div 
      className="relative overflow-hidden shadow-2xl"
      style={{ 
        width: `${width}px`, 
        height: `${height}px`, 
        ...bgStyle,
        transform: `scale(${scale})`,
        transformOrigin: 'top left'
      }}
    >
      {page.elements.map(el => {
        if (el.isHidden) return null;
        
        return (
          <div
            key={el.id}
            style={{
              position: 'absolute',
              left: `${el.x}px`,
              top: `${el.y}px`,
              width: `${el.width}px`,
              height: `${el.height}px`,
              transform: `rotate(${el.rotation || 0}deg)`,
              opacity: el.opacity ?? 1,
            }}
          >
            {el.type === 'rect' && (
              <div 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  backgroundColor: el.fill,
                  borderRadius: `${el.cornerRadius || 0}px` 
                }} 
              />
            )}
            
            {el.type === 'circle' && (
              <div 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  backgroundColor: el.fill,
                  borderRadius: '50%'
                }} 
              />
            )}
            
            {el.type === 'text' && (
              <div 
                style={{
                  width: '100%',
                  height: '100%',
                  color: el.fill,
                  fontFamily: el.fontFamily,
                  fontSize: `${el.fontSize}px`,
                  fontWeight: el.fontWeight,
                  fontStyle: el.fontStyle,
                  textAlign: el.textAlign as any,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: el.textAlign === 'center' ? 'center' : el.textAlign === 'right' ? 'flex-end' : 'flex-start'
                }}
              >
                {el.text}
              </div>
            )}
            
            {el.type === 'image' && el.src && (
              <img 
                src={el.src} 
                alt="Slide element" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
