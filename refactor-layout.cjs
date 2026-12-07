const fs = require('fs'); 
let code = fs.readFileSync('app/editor/page.tsx', 'utf8');

const imports = "import { AlignmentToolbar } from './components/layout/AlignmentToolbar';\nimport { AutoLayoutPanel } from './components/layout/AutoLayoutPanel';\n";
code = code.replace(/import \{ ComponentBrowser \} from '.\/components\/design-system\/ComponentBrowser';/, imports + "import { ComponentBrowser } from './components/design-system/ComponentBrowser';");

const targetPoint = '<div className="p-4 flex flex-col gap-6">';
const replacements = targetPoint + '\n            <AlignmentToolbar />\n            <AutoLayoutPanel />';

code = code.replace(targetPoint, replacements);

fs.writeFileSync('app/editor/page.tsx', code);
console.log('Migration script for Layout system completed.');
