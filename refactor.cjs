const fs = require('fs'); 
let code = fs.readFileSync('app/editor/page.tsx', 'utf8');

const imports = "import { useLayerStore } from './stores/useLayerStore';\nimport { useSelectionStore } from './stores/useSelectionStore';\nimport { LayerPanel } from './components/layers/LayerPanel';\n";
code = code.replace(/import React, { useState, useRef, useEffect } from "react";/, imports + 'import React, { useState, useRef, useEffect } from "react";');

code = code.replace(/type ElementType =[^]+?interface PageData {[^]+?}/, 'import { CanvasElement, PageData, ElementType } from "./types";');

code = code.replace(/const \[pages, setPages\] = useState<PageData\[\]>\(\[[^]+?\}\],\n    \},\n  \]\);/, 'const { pages, setPages, activePageIndex, setActivePageIndex } = useLayerStore();');
code = code.replace(/const \[activePageIndex, setActivePageIndex\] = useState<number>\(0\);/, '');
code = code.replace(/const \[selectedIds, setSelectedIds\] = useState<Set<string>>\(new Set\(\)\);/, 'const { selectedIds, setSelectedIds } = useSelectionStore();');

code = code.replace(/\{ id: "design", label: "Design", icon: Palette \},/, '{ id: "design", label: "Design", icon: Palette },\n            { id: "layers", label: "Layers", icon: Layers },');

code = code.replace(/\{\/\* ELEMENTS TAB \*\/\}/, '{sidebarTab === "layers" && (<LayerPanel />)}\n\n            {/* ELEMENTS TAB */}');

fs.writeFileSync('app/editor/page.tsx', code);
console.log('Migration script completed.');
