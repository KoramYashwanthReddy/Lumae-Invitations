const fs = require('fs');

// 1. Refactor DocumentTabs.tsx
let tabsCode = fs.readFileSync('app/editor/components/documents/DocumentTabs.tsx', 'utf8');

const newImportsTabs = "import { Sparkles } from 'lucide-react';\nimport { useAIStore } from '../../stores/useAIStore';\n";
tabsCode = tabsCode.replace(/import \{ Play, MonitorPlay \} from 'lucide-react';/, "import { Play, MonitorPlay } from 'lucide-react';\n" + newImportsTabs);

const storeInjectTabs = "const { startPresentation } = usePresentationStore();\n  const { toggleWorkspace, isWorkspaceOpen } = useAIStore();";
tabsCode = tabsCode.replace(/const \{ startPresentation \} = usePresentationStore\(\);/, storeInjectTabs);

const rightActionsTabs = `
        {/* Magic AI Toggle */}
        <button 
          onClick={toggleWorkspace}
          className={\`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-md shadow-sm transition-colors border \${isWorkspaceOpen ? 'bg-purple-100 text-purple-700 border-purple-200' : 'bg-white text-purple-600 border-purple-100 hover:bg-purple-50'}\`}
          title="Magic Studio AI (Ctrl+J)"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Magic Studio
        </button>
        <div className="w-[1px] h-4 bg-slate-200 mx-1" />
`;

// Insert it right after `<div className="ml-auto flex items-center h-full pr-4 gap-2">`
tabsCode = tabsCode.replace('<div className="ml-auto flex items-center h-full pr-4 gap-2">', '<div className="ml-auto flex items-center h-full pr-4 gap-2">\n' + rightActionsTabs);

fs.writeFileSync('app/editor/components/documents/DocumentTabs.tsx', tabsCode);


// 2. Refactor page.tsx
let pageCode = fs.readFileSync('app/editor/page.tsx', 'utf8');

const newImportsPage = "import { AIWorkspacePanel } from './components/ai/AIWorkspacePanel';\nimport { MagicTextToolbar } from './components/ai/MagicTextToolbar';\nimport { useAIStore } from './stores/useAIStore';\n";
pageCode = pageCode.replace(/import \{ PresentationPlayer \} from '.\/components\/presentation\/PresentationPlayer';/, newImportsPage + "import { PresentationPlayer } from './components/presentation/PresentationPlayer';");

// Inject useAIStore inside page component
const storeInjectPage = "const { activePageIndex, pages } = activeDoc;\n  const { toggleWorkspace } = useAIStore();\n";
pageCode = pageCode.replace(/const \{ activePageIndex, pages \} = activeDoc;/, storeInjectPage);

// Add shortcut for Ctrl+J
const oldShortcut = "if ((e.ctrlKey || e.metaKey) && e.key === 'z')";
const newShortcut = `if ((e.ctrlKey || e.metaKey) && e.key === 'j') {
        e.preventDefault();
        toggleWorkspace();
        return;
      }\n      if ((e.ctrlKey || e.metaKey) && e.key === 'z')`;
pageCode = pageCode.replace(oldShortcut, newShortcut);


// Render MagicTextToolbar inside the main canvas area (before the actual canvas inner wrapper)
// Find the canvas container: <div className="absolute inset-0 bg-slate-100 overflow-auto...
const canvasContainer = '<div className="absolute inset-0 bg-slate-100 overflow-auto flex items-center justify-center p-8">';
pageCode = pageCode.replace(canvasContainer, canvasContainer + '\n        <MagicTextToolbar selectedElement={singleSelectedElement} />');

// Render AIWorkspacePanel at the end
const endTagsPage = "      <ExportDialog />\n      <AIWorkspacePanel />\n";
pageCode = pageCode.replace("      <ExportDialog />\n", endTagsPage);

fs.writeFileSync('app/editor/page.tsx', pageCode);

console.log('Migration script for AI system completed.');
