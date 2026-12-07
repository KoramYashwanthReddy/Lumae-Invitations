const fs = require('fs'); 
let code = fs.readFileSync('app/editor/page.tsx', 'utf8');

const imports = "import { TemplateBrowser } from './components/templates/TemplateBrowser';\nimport { Template } from './types';\n";
code = code.replace(/import \{ AssetBrowser \} from '.\/components\/assets\/AssetBrowser';/, "import { AssetBrowser } from './components/assets/AssetBrowser';\n" + imports);

// Add the handleApplyTemplate function inside Editor component
// Right after `const activePage = pages[activePageIndex] || pages[0];`
const targetPoint = 'const activePage = pages[activePageIndex] || pages[0];';
const applyTemplateFn = `
  const handleApplyTemplate = (template: Template) => {
    // Confirm before overwrite in a real app, but for now just apply
    const clonedPages = JSON.parse(JSON.stringify(template.pages));
    setPages(clonedPages);
    setActivePageIndex(0);
    setHistory([clonedPages]);
    setHistoryPointer(0);
    setSelectedIds(new Set());
  };
`;
code = code.replace(targetPoint, applyTemplateFn + '\n  ' + targetPoint);

// Inject the TemplateBrowser rendering
// Replacing the placeholder for sidebarTab === "design"
// Wait, currently there is no block for sidebarTab === "design", I'll add it right before "layers"
const targetRender = '{sidebarTab === "layers" && (<LayerPanel />)}';
code = code.replace(targetRender, '{sidebarTab === "design" && (<div className="absolute inset-0 z-20 bg-white"><TemplateBrowser onSelectTemplate={handleApplyTemplate} /></div>)}\n            ' + targetRender);

fs.writeFileSync('app/editor/page.tsx', code);
console.log('Migration script for Template system completed.');
