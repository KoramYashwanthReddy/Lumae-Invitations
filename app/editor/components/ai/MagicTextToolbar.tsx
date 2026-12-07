import React, { useState } from 'react';
import { useDocumentStore } from '../../stores/useDocumentStore';
import { useAIStore } from '../../stores/useAIStore';
import { getAIProvider } from '../../services/aiProvider';
import { Sparkles, Wand2, ChevronDown } from 'lucide-react';
import { CanvasElement } from '../canvas/CanvasElement'; // we only use the type if imported from types

export function MagicTextToolbar({ selectedElement }: { selectedElement: any }) {
  const { updatePages } = useDocumentStore();
  const { providerType } = useAIStore();
  
  const [isOpen, setIsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Only render for single selected text elements
  if (!selectedElement || selectedElement.type !== 'text') return null;

  const handleRewrite = async (promptType: string) => {
    setIsOpen(false);
    setIsGenerating(true);

    const provider = getAIProvider(providerType);
    const baseText = selectedElement.text;
    const prompt = `Action: ${promptType}\nOriginal Text: "${baseText}"`;

    // Clear the text to start streaming the new one
    updatePages(pages => {
      const copy = [...pages];
      const el = copy.find(p => p.elements.some(e => e.id === selectedElement.id))
        ?.elements.find(e => e.id === selectedElement.id);
      if (el && el.type === 'text') el.text = '';
      return copy;
    }, 'Magic Rewrite (Start)', true); // Continuous true to avoid undo history flooding during stream

    try {
      await provider.streamText(prompt, (chunk) => {
        // We do a rapid continuous state update for the streaming effect
        updatePages(pages => {
          const copy = [...pages];
          // Find the active page and the specific element
          for (let p = 0; p < copy.length; p++) {
            const elIndex = copy[p].elements.findIndex(e => e.id === selectedElement.id);
            if (elIndex !== -1) {
              const el = copy[p].elements[elIndex];
              if (el.type === 'text') {
                el.text += chunk;
              }
              break;
            }
          }
          return copy;
        }, 'Magic Rewrite (Stream)', true); // 'true' sets isContinuous
      });
    } catch (err) {
      console.error(err);
      alert('Magic Rewrite failed.');
    } finally {
      setIsGenerating(false);
      // Final commit to history
      updatePages(pages => [...pages], 'Magic Rewrite (Complete)', false);
    }
  };

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30">
      <div className="relative">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          disabled={isGenerating}
          className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <Wand2 className="w-4 h-4 animate-pulse" />
          ) : (
            <Sparkles className="w-4 h-4 text-purple-200" />
          )}
          <span className="text-sm font-bold">{isGenerating ? 'Writing...' : 'Magic Edit'}</span>
          <ChevronDown className="w-4 h-4 ml-1 opacity-70" />
        </button>

        {isOpen && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col py-1 animate-in zoom-in-95 duration-150">
            <button onClick={() => handleRewrite('rewrite')} className="px-4 py-2.5 text-sm text-left font-medium text-slate-700 hover:bg-purple-50 hover:text-purple-700 transition-colors">
              Rewrite
            </button>
            <button onClick={() => handleRewrite('professional')} className="px-4 py-2.5 text-sm text-left font-medium text-slate-700 hover:bg-purple-50 hover:text-purple-700 transition-colors">
              Professional Tone
            </button>
            <button onClick={() => handleRewrite('shorten')} className="px-4 py-2.5 text-sm text-left font-medium text-slate-700 hover:bg-purple-50 hover:text-purple-700 transition-colors">
              Make it shorter
            </button>
            <button onClick={() => handleRewrite('headline')} className="px-4 py-2.5 text-sm text-left font-medium text-slate-700 hover:bg-purple-50 hover:text-purple-700 transition-colors border-t border-slate-100">
              Generate Headline
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
