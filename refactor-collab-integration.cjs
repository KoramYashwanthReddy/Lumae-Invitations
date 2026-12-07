const fs = require('fs');

// 1. Refactor DocumentTabs.tsx
let tabsCode = fs.readFileSync('app/editor/components/documents/DocumentTabs.tsx', 'utf8');

const newImportsTabs = "import { MessageSquare, Users } from 'lucide-react';\nimport { useCollaborationStore } from '../../stores/useCollaborationStore';\nimport { AvatarPile } from '../collaboration/AvatarPile';\n";
tabsCode = tabsCode.replace(/import \{ Sparkles \} from 'lucide-react';/, "import { Sparkles } from 'lucide-react';\n" + newImportsTabs);

const storeInjectTabs = "const { toggleWorkspace, isWorkspaceOpen } = useAIStore();\n  const { toggleComments, isCommentsOpen, toggleShare } = useCollaborationStore();";
tabsCode = tabsCode.replace(/const \{ toggleWorkspace, isWorkspaceOpen \} = useAIStore\(\);/, storeInjectTabs);

const rightActionsTabs = `
        {/* Collaboration Tools */}
        <AvatarPile />
        
        <button 
          onClick={toggleComments}
          className={\`ml-2 p-1.5 rounded-md hover:bg-slate-200 transition-colors \${isCommentsOpen ? 'bg-slate-200 text-slate-800' : 'text-slate-500'}\`}
          title="Comments"
        >
          <MessageSquare className="w-4 h-4" />
        </button>

        <button 
          onClick={toggleShare}
          className="ml-2 flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-md hover:bg-blue-700 shadow-sm transition-colors"
        >
          <Users className="w-3.5 h-3.5" /> Share
        </button>
        <div className="w-[1px] h-4 bg-slate-200 mx-1" />
`;

// Insert it right after `<div className="ml-auto flex items-center h-full pr-4 gap-2">`
tabsCode = tabsCode.replace('<div className="ml-auto flex items-center h-full pr-4 gap-2">', '<div className="ml-auto flex items-center h-full pr-4 gap-2">\n' + rightActionsTabs);

fs.writeFileSync('app/editor/components/documents/DocumentTabs.tsx', tabsCode);

// 2. Refactor page.tsx
let pageCode = fs.readFileSync('app/editor/page.tsx', 'utf8');

const newImportsPage = "import { LiveCursors } from './components/collaboration/LiveCursors';\nimport { CommentsDrawer } from './components/collaboration/CommentsDrawer';\nimport { ShareDialog } from './components/collaboration/ShareDialog';\nimport { useCollaborationStore } from './stores/useCollaborationStore';\n";
pageCode = pageCode.replace(/import \{ AIWorkspacePanel \} from '.\/components\/ai\/AIWorkspacePanel';/, newImportsPage + "import { AIWorkspacePanel } from './components/ai/AIWorkspacePanel';");

const storeInjectPage = "const { toggleWorkspace } = useAIStore();\n  const { updatePeerCursor, myId } = useCollaborationStore();\n";
pageCode = pageCode.replace(/const \{ toggleWorkspace \} = useAIStore\(\);/, storeInjectPage);

// Add pointer tracking to canvas inner
const oldCanvasInner = '<div className="relative shadow-2xl transition-transform" style={{ width: 864 * zoom / 100, height: 612 * zoom / 100, transform: `scale(${zoom / 100})`, transformOrigin: "top left" }}>';
const newCanvasInner = `<div 
            className="relative shadow-2xl transition-transform" 
            style={{ width: 864 * zoom / 100, height: 612 * zoom / 100, transform: \`scale(\${zoom / 100})\`, transformOrigin: "top left" }}
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / (zoom / 100);
              const y = (e.clientY - rect.top) / (zoom / 100);
              // Broadcast my cursor (mock)
              updatePeerCursor(myId, { x, y });
            }}
          >
          <LiveCursors />`;
pageCode = pageCode.replace(oldCanvasInner, newCanvasInner);

// Render CommentsDrawer and ShareDialog at the end
const endTagsPage = "      <AIWorkspacePanel />\n      <CommentsDrawer />\n      <ShareDialog />\n";
pageCode = pageCode.replace("      <AIWorkspacePanel />\n", endTagsPage);

fs.writeFileSync('app/editor/page.tsx', pageCode);

console.log('Migration script for Collaboration system completed.');
