import React, { useState } from 'react';
import { useComponentStore } from '../../stores/useComponentStore';
import { Search, Component as ComponentIcon, Grid, List, ChevronRight } from 'lucide-react';

export function ComponentBrowser() {
  const { components } = useComponentStore();
  const [searchTerm, setSearchTerm] = useState('');
  
  const componentList = Object.values(components).filter(c => 
    c.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-white text-slate-800 text-sm">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <h3 className="font-semibold text-slate-800 flex items-center gap-2">
          <ComponentIcon className="w-4 h-4 text-purple-600" />
          Components
        </h3>
      </div>
      
      <div className="mt-4 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search components..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-9 pr-4 py-2 bg-slate-100 border border-slate-200 rounded-lg text-sm placeholder-slate-400 outline-none focus:bg-white focus:border-purple-600 transition-all"
        />
      </div>
      
      <div className="flex-1 overflow-y-auto mt-4 pr-2">
        {componentList.length === 0 ? (
          <div className="text-center text-slate-400 mt-10">
            <p>No components found.</p>
            <p className="text-xs mt-2">Select a group or frame on the canvas and press Ctrl+Alt+K to create a component.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {componentList.map(comp => (
              <div 
                key={comp.id}
                className="aspect-square bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-purple-500 hover:shadow-sm transition-all"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('application/lumae-component', comp.id);
                }}
              >
                {/* Visual placeholder for component thumbnail */}
                <div className="w-12 h-12 rounded bg-purple-100 border border-purple-200 flex items-center justify-center mb-2">
                  <ComponentIcon className="w-5 h-5 text-purple-600" />
                </div>
                <span className="text-xs font-medium text-slate-700 truncate w-full text-center px-2">
                  {comp.name || 'Component'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
