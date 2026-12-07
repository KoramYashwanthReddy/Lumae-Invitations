import React, { useEffect } from 'react';
import { useCollaborationStore } from '../../stores/useCollaborationStore';
import { initMockMultiplayer } from '../../services/mockSocket';

export function AvatarPile() {
  const { peers } = useCollaborationStore();

  useEffect(() => {
    // Start the multiplayer simulator on mount
    initMockMultiplayer();
  }, []);

  const peerList = Object.values(peers);

  return (
    <div className="flex items-center">
      {peerList.map((peer, idx) => (
        <div 
          key={peer.id} 
          className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-sm -ml-2 first:ml-0 relative group cursor-pointer"
          style={{ backgroundColor: peer.color, zIndex: 10 - idx }}
        >
          {peer.name.charAt(0)}
          
          {/* Tooltip */}
          <div className="absolute top-full mt-2 hidden group-hover:block bg-slate-800 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-50">
            {peer.name}
          </div>
        </div>
      ))}
    </div>
  );
}
