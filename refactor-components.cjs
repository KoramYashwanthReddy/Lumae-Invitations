const fs = require('fs'); 
let code = fs.readFileSync('app/editor/page.tsx', 'utf8');

const imports = "import { ComponentBrowser } from './components/design-system/ComponentBrowser';\nimport { Component as ComponentIcon } from 'lucide-react';\n";
code = code.replace(/import \{ LayerPanel \} from '.\/components\/layers\/LayerPanel';/, "import { LayerPanel } from './components/layers/LayerPanel';\n" + imports);

code = code.replace(/\{ id: "design", label: "Design", icon: Palette \},/, '{ id: "design", label: "Design", icon: Palette },\n            { id: "components", label: "Components", icon: ComponentIcon },');

code = code.replace(/\{sidebarTab === "layers" && \(<LayerPanel \/>\)\}/, '{sidebarTab === "layers" && (<LayerPanel />)}\n            {sidebarTab === "components" && (<ComponentBrowser />)}');

fs.writeFileSync('app/editor/page.tsx', code);
console.log('Migration script for Components completed.');
