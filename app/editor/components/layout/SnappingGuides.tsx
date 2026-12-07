import React from 'react';

export interface GuideLine {
  id: string;
  type: 'vertical' | 'horizontal';
  position: number;
}

interface SnappingGuidesProps {
  guides: GuideLine[];
  canvasWidth: number;
  canvasHeight: number;
  zoom: number;
}

export function SnappingGuides({ guides, canvasWidth, canvasHeight, zoom }: SnappingGuidesProps) {
  if (!guides || guides.length === 0) return null;

  return (
    <>
      {guides.map((guide) => {
        if (guide.type === 'vertical') {
          return (
            <div 
              key={guide.id}
              className="absolute pointer-events-none z-50 bg-pink-500"
              style={{
                left: `${guide.position}px`,
                top: 0,
                bottom: 0,
                width: `${1 / (zoom / 100)}px`,
              }}
            />
          );
        } else {
          return (
            <div 
              key={guide.id}
              className="absolute pointer-events-none z-50 bg-pink-500"
              style={{
                top: `${guide.position}px`,
                left: 0,
                right: 0,
                height: `${1 / (zoom / 100)}px`,
              }}
            />
          );
        }
      })}
    </>
  );
}
