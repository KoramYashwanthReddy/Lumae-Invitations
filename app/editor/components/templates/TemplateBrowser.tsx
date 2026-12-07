import React, { useState } from 'react';
import { useTemplateStore } from '../../stores/useTemplateStore';
import { Search, Heart, Star, Sparkles, Filter, MoreVertical, SlidersHorizontal } from 'lucide-react';
import { Template, TemplateCategory } from '../../types';

interface TemplateBrowserProps {
  onSelectTemplate: (template: Template) => void;
}

export function TemplateBrowser({ onSelectTemplate }: TemplateBrowserProps) {
  const { templates, favorites, toggleFavorite } = useTemplateStore();
  
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const pillTags = ['Featured', 'Trending', 'Favorites', 'Recently Used', 'Team', 'Custom'];

  const filteredTemplates = templates.filter(t => {
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()) && !t.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))) return false;
    return true;
  });

  const handleTemplateClick = (template: Template) => {
    onSelectTemplate(template);
  };

  return (
    <div className="flex flex-col h-full bg-white relative font-sans">
      {/* Header & Search */}
      <div className="p-4 pb-2 border-b-0 flex flex-col gap-4 shrink-0">
        
        <div className="relative flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search design..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-10 py-2.5 bg-[#f5f6f8] border border-transparent rounded-lg text-sm placeholder-slate-400 outline-none focus:bg-white focus:border-purple-600 transition-all font-medium text-slate-700"
          />
          <button className="absolute right-2 p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-md transition-colors">
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between mt-2">
          <h3 className="text-[11px] font-extrabold text-slate-500 tracking-wider">TEMPLATES</h3>
          <span className="px-2 py-0.5 bg-purple-50 text-purple-600 font-bold text-[10px] rounded-full">
            {filteredTemplates.length} shown
          </span>
        </div>

        {/* Categories / Pill tags */}
        <div className="flex flex-wrap gap-2">
          {pillTags.map(tag => (
            <button 
              key={tag}
              onClick={() => setCategoryFilter(tag)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                categoryFilter === tag 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-[#f5f6f8] text-slate-700 hover:bg-slate-200 border border-transparent'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-4 pt-2 pb-20 custom-scrollbar">
        {filteredTemplates.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-3">
            <Search className="w-8 h-8 opacity-50" />
            <p className="text-sm font-medium text-center">No templates found.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            
            {/* Template Card 1 (Aurelia & Julian mock layout based on image) */}
            <div 
              className="group relative rounded-2xl border border-transparent overflow-hidden bg-[#fdfafb] cursor-pointer hover:shadow-md transition-all flex flex-col p-3 pb-4"
              onClick={() => handleTemplateClick(filteredTemplates[0] || templates[0])}
            >
              {/* Thumbnail Area */}
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#f7f5f2] relative border border-slate-100">
                {/* Fallback color if no image */}
              </div>
              
              <div className="mt-3 px-1 flex flex-col gap-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">FEATURED TEMPLATES</span>
                <h4 className="text-[13px] font-bold text-slate-900 mt-0.5">Aurelia & Julian</h4>
                <p className="text-[11px] text-slate-400">96% trend match - double-click to apply</p>
              </div>
            </div>

            {/* Template Card 2 (Neon Nights mock layout based on image) */}
            <div 
              className="group relative rounded-2xl border border-transparent overflow-hidden bg-white cursor-pointer hover:shadow-md transition-all flex flex-col p-3 pb-4"
              onClick={() => handleTemplateClick(filteredTemplates[1] || templates[1] || templates[0])}
            >
              {/* Thumbnail Area */}
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#151c2c] relative border border-slate-100">
                {/* Dark fallback color */}
              </div>
              
              <div className="mt-3 px-1 flex flex-col gap-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">TRENDING</span>
                <h4 className="text-[13px] font-bold text-slate-900 mt-0.5">Neon Nights</h4>
                <p className="text-[11px] text-slate-400">91% trend match - double-click to apply</p>
              </div>
            </div>

            {/* Dynamically render actual templates if there are more */}
            {filteredTemplates.slice(2).map((template, idx) => (
              <div 
                key={template.id} 
                className="group relative rounded-2xl border border-transparent overflow-hidden bg-slate-50 cursor-pointer hover:shadow-md transition-all flex flex-col p-3 pb-4"
                onClick={() => handleTemplateClick(template)}
              >
                <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-slate-200 relative border border-slate-100">
                  <img 
                    src={template.thumbnailUrl} 
                    alt={template.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                  {template.isPremium && (
                    <div className="absolute bottom-2 right-2 bg-amber-400 text-white p-1 rounded-full shadow-sm">
                      <Star className="w-3 h-3 fill-current" />
                    </div>
                  )}
                </div>
                
                <div className="mt-3 px-1 flex flex-col gap-0.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {idx % 2 === 0 ? 'TEAM' : 'CUSTOM'}
                  </span>
                  <h4 className="text-[13px] font-bold text-slate-900 mt-0.5">{template.title}</h4>
                  <p className="text-[11px] text-slate-400">88% trend match - double-click to apply</p>
                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}
