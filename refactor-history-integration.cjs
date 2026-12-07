const fs = require('fs'); 
let code = fs.readFileSync('app/editor/page.tsx', 'utf8');

const imports = "import { HistoryPanel } from './components/history/HistoryPanel';\nimport { History } from 'lucide-react';\n";
code = code.replace(/import \{ TemplateBrowser \} from '.\/components\/templates\/TemplateBrowser';/, "import { TemplateBrowser } from './components/templates/TemplateBrowser';\n" + imports);

// Add the history tab button
code = code.replace(/\{ id: "design", label: "Design", icon: Palette \},/, '{ id: "design", label: "Design", icon: Palette },\n            { id: "history", label: "History", icon: History },');

// Render HistoryPanel
const targetRender = '{sidebarTab === "design" && (<div className="absolute inset-0 z-20 bg-white"><TemplateBrowser onSelectTemplate={handleApplyTemplate} /></div>)}';
code = code.replace(targetRender, targetRender + '\n            {sidebarTab === "history" && (<div className="absolute inset-0 z-20 bg-white"><HistoryPanel /></div>)}');

// Update undo and redo shortcut handlers in page.tsx if they exist
// Currently handleKeyDown does:
// if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); }
// This is already fully wired up because I exposed undo/redo from useDocumentStore in my previous script!

fs.writeFileSync('app/editor/page.tsx', code);
console.log('Migration script for History system completed.');
