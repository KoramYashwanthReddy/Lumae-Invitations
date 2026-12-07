const fs = require('fs');

let tabsCode = fs.readFileSync('app/editor/components/documents/DocumentTabs.tsx', 'utf8');

// Imports
const newImports = "import { Play, MonitorPlay } from 'lucide-react';\nimport { usePresentationStore } from '../../stores/usePresentationStore';\n";
tabsCode = tabsCode.replace(/import \{ Upload, Download \} from 'lucide-react';/, "import { Upload, Download } from 'lucide-react';\n" + newImports);

// Store
const storeInject = "const { openExportDialog } = useExportStore();\n  const { startPresentation } = usePresentationStore();";
tabsCode = tabsCode.replace(/const \{ openExportDialog \} = useExportStore\(\);/, storeInject);

// UI Buttons
const rightActions = `
      <div className="ml-auto flex items-center h-full pr-4 gap-2">
        
        {/* Presentation Controls */}
        <div className="flex items-center bg-slate-200 p-0.5 rounded-lg mr-2">
          <button 
            onClick={() => startPresentation(activeDocumentId ? documents.find(d => d.id === activeDocumentId)?.activePageIndex || 0 : 0, 'standard')}
            className="flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-white rounded-md transition-colors"
            title="Present Fullscreen"
          >
            <Play className="w-3.5 h-3.5" /> Present
          </button>
          <div className="w-[1px] h-4 bg-slate-300 mx-1" />
          <button 
            onClick={() => startPresentation(activeDocumentId ? documents.find(d => d.id === activeDocumentId)?.activePageIndex || 0 : 0, 'presenter')}
            className="flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-white rounded-md transition-colors"
            title="Presenter View"
          >
            <MonitorPlay className="w-3.5 h-3.5" /> Presenter View
          </button>
        </div>

        <label className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer shadow-sm transition-colors">
`;

tabsCode = tabsCode.replace('<label className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer shadow-sm transition-colors">', rightActions);

fs.writeFileSync('app/editor/components/documents/DocumentTabs.tsx', tabsCode);
console.log('DocumentTabs refactored for presentation');
