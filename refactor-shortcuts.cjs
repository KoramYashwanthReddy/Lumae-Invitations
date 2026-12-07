const fs = require('fs'); 
let code = fs.readFileSync('app/editor/page.tsx', 'utf8');

const storeImport = "import { useComponentStore } from './stores/useComponentStore';\n";
code = code.replace(/import \{ useSelectionStore \} from '.\/stores\/useSelectionStore';/, storeImport + "import { useSelectionStore } from './stores/useSelectionStore';");

const hookInit = "const { registerComponent } = useComponentStore();\n";
code = code.replace(/const \{ selectedIds, setSelectedIds \} = useSelectionStore\(\);/, 'const { selectedIds, setSelectedIds } = useSelectionStore();\n  ' + hookInit);

const keyboardLogic = `
      // Ctrl+Alt+K for Create Component
      if ((e.ctrlKey || e.metaKey) && e.altKey && e.key === 'k') {
        e.preventDefault();
        if (selectedIds.size > 0) {
          // Convert selection to component
          const selectedArray = Array.from(selectedIds);
          // Simple logic: we take the first selected element and make it a component
          // In a real system, we'd group them and make the group a component
          const firstSelected = pages[activePageIndex].elements.find(el => el.id === selectedArray[0]);
          if (firstSelected) {
            registerComponent(firstSelected);
            alert('Component Created!');
          }
        }
      }
`;

code = code.replace(/if \(\(e\.ctrlKey \|\| e\.metaKey\) && e\.key === 'y'\) \{[^}]+?\}/, "if ((e.ctrlKey || e.metaKey) && e.key === 'y') {\n          e.preventDefault();\n          redo();\n        }" + keyboardLogic);

fs.writeFileSync('app/editor/page.tsx', code);
console.log('Migration script for Shortcuts completed.');
