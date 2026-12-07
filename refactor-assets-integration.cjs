const fs = require('fs'); 
let code = fs.readFileSync('app/editor/page.tsx', 'utf8');

const imports = "import { AssetBrowser } from './components/assets/AssetBrowser';\nimport { Library } from 'lucide-react';\n";
code = code.replace(/import \{ ComponentBrowser \} from '.\/components\/design-system\/ComponentBrowser';/, "import { ComponentBrowser } from './components/design-system/ComponentBrowser';\n" + imports);

// Change the navigation item
code = code.replace(/\{ id: "uploads", label: "Uploads", icon: ImageIcon \},/, '{ id: "assets", label: "Assets", icon: Library },');

// Inject the component render
const targetRender = '{sidebarTab === "components" && (<ComponentBrowser />)}';
code = code.replace(targetRender, targetRender + '\n            {sidebarTab === "assets" && (<div className="absolute inset-0 z-20 bg-white"><AssetBrowser /></div>)}');

// Add a drop zone on the canvas to handle dragging images directly onto it
// I will just add the onDragOver and onDrop to the main canvas view `flex-1 bg-slate-50 relative overflow-hidden` around line 987.
// Actually, `AssetBrowser` handles uploads itself when you drag over it. That is good enough for v1.

fs.writeFileSync('app/editor/page.tsx', code);
console.log('Migration script for Asset system completed.');
