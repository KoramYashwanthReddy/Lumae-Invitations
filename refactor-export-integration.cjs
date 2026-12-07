const fs = require('fs'); 

// 1. Refactor DocumentTabs.tsx
let tabsCode = fs.readFileSync('app/editor/components/documents/DocumentTabs.tsx', 'utf8');

const tabsImports = "import { Upload, Download } from 'lucide-react';\nimport { useExportStore } from '../../stores/useExportStore';\nimport { importDocumentFromJSON } from '../../utils/exportEngine';\n";
tabsCode = tabsCode.replace(/import \{ Plus, X \} from 'lucide-react';/, "import { Plus, X } from 'lucide-react';\n" + tabsImports);

const storeInject = "const { documents, activeDocumentId, switchDocument, closeDocument, createDocument, openDocument } = useDocumentStore();\n  const { openExportDialog } = useExportStore();";
tabsCode = tabsCode.replace(/const \{ documents, activeDocumentId, switchDocument, closeDocument, createDocument \} = useDocumentStore\(\);/, storeInject);

const importLogic = `
  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const doc = await importDocumentFromJSON(file);
      openDocument(doc);
    } catch (err) {
      console.error(err);
      alert('Failed to import document');
    }
  };
`;
tabsCode = tabsCode.replace('return (', importLogic + '\n  return (');

const rightActions = `
      <div className="ml-auto flex items-center h-full pr-4 gap-2">
        <label className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer shadow-sm transition-colors">
          <Upload className="w-3.5 h-3.5" />
          Import
          <input type="file" accept=".lumae,.json" className="hidden" onChange={handleImport} />
        </label>
        
        <button 
          onClick={openExportDialog}
          className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white bg-purple-600 rounded-md hover:bg-purple-700 shadow-sm transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          Export
        </button>
      </div>
`;
tabsCode = tabsCode.replace('</button>\n    </div>', '</button>\n' + rightActions + '    </div>');

fs.writeFileSync('app/editor/components/documents/DocumentTabs.tsx', tabsCode);

// 2. Refactor page.tsx to include ExportDialog
let pageCode = fs.readFileSync('app/editor/page.tsx', 'utf8');
const pageImports = "import { ExportDialog } from './components/export/ExportDialog';\n";
pageCode = pageCode.replace(/import \{ DocumentTabs \} from '.\/components\/documents\/DocumentTabs';/, "import { DocumentTabs } from './components/documents/DocumentTabs';\n" + pageImports);

const wrapperEnd = '      <footer className="h-[40px]';
pageCode = pageCode.replace(wrapperEnd, '      <ExportDialog />\n' + wrapperEnd);

fs.writeFileSync('app/editor/page.tsx', pageCode);

console.log('Migration script for Export system completed.');
