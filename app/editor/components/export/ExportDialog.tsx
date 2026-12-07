import React, { useState } from 'react';
import { useExportStore } from '../../stores/useExportStore';
import { useDocumentStore } from '../../stores/useDocumentStore';
import { exportPageToSVG, exportDocumentToJSON } from '../../utils/exportEngine';
import { Download, X, FileJson, Image as ImageIcon } from 'lucide-react';

export function ExportDialog() {
  const { isExportDialogOpen, closeExportDialog } = useExportStore();
  const { documents, activeDocumentId } = useDocumentStore();
  
  const [format, setFormat] = useState<'SVG' | 'JSON'>('SVG');
  const [pageSelection, setPageSelection] = useState<'current' | 'all'>('current');

  if (!isExportDialogOpen) return null;

  const activeDoc = documents.find(d => d.id === activeDocumentId);
  if (!activeDoc) return null;

  const handleExport = () => {
    if (format === 'SVG') {
      // Export SVG for current page
      const activePage = activeDoc.pages[activeDoc.activePageIndex] || activeDoc.pages[0];
      exportPageToSVG(activePage);
    } else if (format === 'JSON') {
      // Export entire project as JSON
      exportDocumentToJSON(activeDoc);
    }
    closeExportDialog();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <h2 className="text-lg font-bold text-slate-800">Export Options</h2>
          <button onClick={closeExportDialog} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-6">
          
          {/* Format Selection */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">File Type</label>
            <div className="grid grid-cols-2 gap-3">
              
              <button 
                onClick={() => setFormat('SVG')}
                className={`p-3 flex flex-col gap-2 rounded-xl border-2 text-left transition-colors ${format === 'SVG' ? 'border-purple-600 bg-purple-50' : 'border-slate-200 hover:border-slate-300'}`}
              >
                <div className="flex items-center gap-2">
                  <ImageIcon className={`w-5 h-5 ${format === 'SVG' ? 'text-purple-600' : 'text-slate-500'}`} />
                  <span className={`font-bold ${format === 'SVG' ? 'text-purple-700' : 'text-slate-700'}`}>SVG</span>
                </div>
                <span className="text-[11px] text-slate-500">Scalable Vector Graphic. Best for sharp web assets and printing.</span>
              </button>

              <button 
                onClick={() => setFormat('JSON')}
                className={`p-3 flex flex-col gap-2 rounded-xl border-2 text-left transition-colors ${format === 'JSON' ? 'border-purple-600 bg-purple-50' : 'border-slate-200 hover:border-slate-300'}`}
              >
                <div className="flex items-center gap-2">
                  <FileJson className={`w-5 h-5 ${format === 'JSON' ? 'text-purple-600' : 'text-slate-500'}`} />
                  <span className={`font-bold ${format === 'JSON' ? 'text-purple-700' : 'text-slate-700'}`}>Lumae (.json)</span>
                </div>
                <span className="text-[11px] text-slate-500">Project backup file. Can be imported later to restore layers.</span>
              </button>

            </div>
          </div>

          {/* Page Selection (Only relevant for SVG/PNG exports right now) */}
          {format !== 'JSON' && (
            <div className="flex flex-col gap-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pages</label>
              <select 
                value={pageSelection}
                onChange={(e) => setPageSelection(e.target.value as any)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:border-purple-600"
              >
                <option value="current">Current Page (Page {activeDoc.activePageIndex + 1})</option>
                {/* Future: 'all' to generate a ZIP of all pages */}
              </select>
            </div>
          )}

          {/* Quality Warning */}
          <div className="p-3 bg-blue-50 text-blue-800 text-xs rounded-lg border border-blue-100 leading-relaxed">
            <strong>Pro Tip:</strong> SVG exports preserve text nodes and vectors exactly as drawn on the canvas, retaining infinite quality.
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-end bg-slate-50 gap-3">
          <button 
            onClick={closeExportDialog}
            className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-800"
          >
            Cancel
          </button>
          <button 
            onClick={handleExport}
            className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold rounded-lg shadow-sm flex items-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download {format}
          </button>
        </div>

      </div>
    </div>
  );
}
