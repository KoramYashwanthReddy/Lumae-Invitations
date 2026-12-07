const fs = require('fs'); 
let code = fs.readFileSync('app/editor/page.tsx', 'utf8');

const imports = "import { useDocumentStore } from './stores/useDocumentStore';\nimport { DocumentTabs } from './components/documents/DocumentTabs';\n";
code = code.replace(/import \{ useSelectionStore \} from '.\/stores\/useSelectionStore';/, imports + "import { useSelectionStore } from './stores/useSelectionStore';");

// 1. Remove useState for pages, history, activePageIndex
const stateStart = /const \[pages, setPages\] = useState<PageData\[\]>\([\s\S]*?\}\]\);\n\n  const \[activePageIndex, setActivePageIndex\] = useState\(0\);\n  const \[history, setHistory\] = useState<PageData\[\]\[\]>\(\[\]\);\n  const \[historyPointer, setHistoryPointer\] = useState\(0\);/;
const storeInject = `const { documents, activeDocumentId, updatePages, setPages, setActivePageIndex, addPage, undo, redo } = useDocumentStore();
  const activeDocument = documents.find(d => d.id === activeDocumentId);
  const pages = activeDocument?.pages || [];
  const activePageIndex = activeDocument?.activePageIndex || 0;
  const history = activeDocument?.history || [];
  const historyPointer = activeDocument?.historyPointer || 0;
`;
code = code.replace(stateStart, storeInject);

// 2. Remove the old updatePages function
const updatePagesOld = /const updatePages = \(\updater: \(prev: PageData\[\]\) => PageData\[\]\) => \{\s*setPages\(\(prev\) => \{\s*const next = updater\(prev\);\s*pushToHistory\(next\);\s*return next;\s*\}\);\s*\};\s*/;
code = code.replace(updatePagesOld, '');

// 3. Remove undo and redo definitions
const undoRedoOld = /const undo = \(\) => \{[\s\S]*?setSelectedIds\(new Set\(\)\);\s*\}\s*\};\s*const redo = \(\) => \{[\s\S]*?setSelectedIds\(new Set\(\)\);\s*\}\s*\};\s*/;
code = code.replace(undoRedoOld, '');

// 4. Remove pushToHistory and the useEffect history init
const historyLogic = /const pushToHistory = \(newPages: PageData\[\]\) => \{[\s\S]*?\};\s*useEffect\(\(\) => \{[\s\S]*?\}\, \[\]\);\s*/;
code = code.replace(historyLogic, '');

// 5. Inject DocumentTabs at the very top, inside the <div className="h-screen w-full flex flex-col bg-slate-50 text-slate-800 font-sans overflow-hidden">
const wrapperStart = '<div className="h-screen w-full flex flex-col bg-slate-50 text-slate-800 font-sans overflow-hidden">';
code = code.replace(wrapperStart, wrapperStart + '\n      <DocumentTabs />');

// 6. Fix applyTemplate inside page.tsx (it uses clonedPages, setPages, setActivePageIndex, setHistory)
// Since we redefined setPages and setActivePageIndex from the store, and removed setHistory, we need to fix it.
const applyTemplateOld = /setHistory\(\[clonedPages\]\);\s*setHistoryPointer\(0\);/;
code = code.replace(applyTemplateOld, '');

fs.writeFileSync('app/editor/page.tsx', code);
console.log('Migration script for Document system completed.');
