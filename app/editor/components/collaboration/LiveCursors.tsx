import React from 'react';
import { useCollaborationStore } from '../../stores/useCollaborationStore';

export function LiveCursors() {
  const { peers } = useCollaborationStore();

  return (
    <>
      {Object.values(peers).map((peer) => {
        if (!peer.cursor) return null;
        
        return (
          <div
            key={peer.id}
            className="absolute top-0 left-0 pointer-events-none z-[100] transition-transform duration-75"
            style={{
              transform: `translate(${peer.cursor.x}px, ${peer.cursor.y}px)`,
            }}
          >
            {/* The SVG Cursor */}
            <svg
              width="24"
              height="36"
              viewBox="0 0 24 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-md"
            >
              <path
                d="M5.65376 2.15376C5.40578 1.65778 4.6908 1.66687 4.4566 2.16912L0.260829 11.1645C0.0381488 11.642 0.387905 12.1865 0.916847 12.1865H3.63321L3.93175 16.9242C3.96783 17.4967 4.44473 17.9357 5.01831 17.9357C5.61718 17.9357 6.10307 17.4589 6.09633 16.8601L5.94095 12.1865H8.38466C8.89539 12.1865 9.2435 11.6657 9.03746 11.196L5.65376 2.15376Z"
                fill={peer.color}
                stroke="white"
                strokeWidth="1.5"
              />
            </svg>
            
            {/* Name Tag */}
            <div
              className="absolute left-4 top-4 px-2 py-0.5 rounded-br-lg rounded-tr-lg rounded-bl-lg text-[10px] font-bold text-white whitespace-nowrap shadow-sm"
              style={{ backgroundColor: peer.color }}
            >
              {peer.name}
            </div>
          </div>
        );
      })}
    </>
  );
}
