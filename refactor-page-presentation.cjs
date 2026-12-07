const fs = require('fs');
let code = fs.readFileSync('app/editor/page.tsx', 'utf8');

// 1. Imports
const imports = "import { PresentationPlayer } from './components/presentation/PresentationPlayer';\nimport { PresenterView } from './components/presentation/PresenterView';\n";
code = code.replace(/import \{ ExportDialog \} from '.\/components\/export\/ExportDialog';/, "import { ExportDialog } from './components/export/ExportDialog';\n" + imports);

// 2. Remove old state
code = code.replace(/const \[notesText, setNotesText\] = useState\(""\);\n/, "");

// 3. Update textarea to use activePage.notes
const oldTextarea = `<textarea
              placeholder="Type your slide notes here..."
              value={notesText}
              onChange={(e) => setNotesText(e.target.value)}
              className="w-full h-24 p-2 text-xs border border-slate-200 rounded outline-none focus:border-purple-600 resize-none"
            />`;
const newTextarea = `<textarea
              placeholder="Type your slide notes here..."
              value={activePage.notes || ''}
              onChange={(e) => {
                updatePages(prev => {
                  const copy = [...prev];
                  copy[activePageIndex] = { ...copy[activePageIndex], notes: e.target.value };
                  return copy;
                }, 'Update Notes');
              }}
              className="w-full h-24 p-2 text-xs border border-slate-200 rounded outline-none focus:border-purple-600 resize-none"
            />`;
code = code.replace(oldTextarea, newTextarea);

// 4. Render components
const endTags = "      <ExportDialog />\n      <PresentationPlayer />\n      <PresenterView />\n      <footer";
code = code.replace("      <ExportDialog />\n      <footer", endTags);

fs.writeFileSync('app/editor/page.tsx', code);
console.log('page.tsx refactored for presentation');
