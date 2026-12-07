import { Document, PageData, CanvasElement } from '../types';

/**
 * Downloads a string payload as a file in the browser.
 */
function downloadStringAsFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Exports a full Lumae Document as a serialized JSON .lumae file for backups/imports.
 */
export function exportDocumentToJSON(doc: Document) {
  // Deep clone to safely remove history or keep it? For backup, history is huge.
  // We'll export the document with history to preserve true fidelity.
  const payload = JSON.stringify(doc, null, 2);
  const filename = `${doc.title.replace(/\s+/g, '_')}_Backup.lumae`;
  downloadStringAsFile(payload, filename, 'application/json');
}

/**
 * Reads a JSON file and parses it into a Lumae Document object.
 */
export function importDocumentFromJSON(file: File): Promise<Document> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const result = e.target?.result as string;
        const doc = JSON.parse(result) as Document;
        
        // Very basic structural check
        if (!doc.id || !doc.pages) {
          throw new Error("Invalid Lumae Project File");
        }
        
        // Force a new ID to avoid collisions if opened twice
        doc.id = `doc-imported-${Date.now()}`;
        resolve(doc);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsText(file);
  });
}

/**
 * Compiles a single PageData into an SVG string.
 */
export function exportPageToSVG(page: PageData) {
  // Assume a default width/height since we don't have global canvas dimensions in PageData yet
  // We'll use 864x612 based on the footer dimensions
  const width = 864;
  const height = 612;

  let elementsSvg = '';

  for (const el of page.elements) {
    if (el.isHidden) continue;
    
    // Position and transform
    const transform = `translate(${el.x}, ${el.y}) rotate(${el.rotation || 0})`;
    
    if (el.type === 'rect') {
      elementsSvg += `<rect x="0" y="0" width="${el.width}" height="${el.height}" fill="${el.fill}" opacity="${el.opacity}" rx="${el.cornerRadius || 0}" transform="${transform}" />\n`;
    } 
    else if (el.type === 'circle') {
      // Circle rx/ry in SVG is center-based, our x/y is top-left
      const cx = el.width / 2;
      const cy = el.height / 2;
      elementsSvg += `<ellipse cx="${cx}" cy="${cy}" rx="${cx}" ry="${cy}" fill="${el.fill}" opacity="${el.opacity}" transform="${transform}" />\n`;
    }
    else if (el.type === 'text') {
      // SVG text y-coordinate is the baseline, while standard DOM text is top-left.
      // We'll approximate by adding the fontSize to the y.
      elementsSvg += `<text x="0" y="${el.fontSize || 24}" fill="${el.fill}" opacity="${el.opacity}" font-family="${el.fontFamily}" font-size="${el.fontSize}px" font-weight="${el.fontWeight || 'normal'}" font-style="${el.fontStyle || 'normal'}" transform="${transform}">${el.text}</text>\n`;
    }
    else if (el.type === 'image' && el.src) {
      elementsSvg += `<image href="${el.src}" x="0" y="0" width="${el.width}" height="${el.height}" opacity="${el.opacity}" transform="${transform}" preserveAspectRatio="none" />\n`;
    }
  }

  // Handle gradient vs solid background
  let defs = '';
  let bgFill = page.background;
  
  if (page.background.startsWith('linear-gradient')) {
    // Very rudimentary extraction of gradient colors (e.g. linear-gradient(135deg, #f6d365 0%, #fda085 100%))
    // For a robust implementation, you need a CSS parser. Here we fallback to white or use a defs id.
    const colors = page.background.match(/#[0-9a-fA-F]{3,6}/g);
    if (colors && colors.length >= 2) {
      defs = `
        <defs>
          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${colors[0]}" />
            <stop offset="100%" stop-color="${colors[1]}" />
          </linearGradient>
        </defs>
      `;
      bgFill = 'url(#bgGrad)';
    } else {
      bgFill = '#ffffff';
    }
  }

  const svgString = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      ${defs}
      <rect width="100%" height="100%" fill="${bgFill}" />
      <g>
        ${elementsSvg}
      </g>
    </svg>
  `.trim();

  const filename = `${page.title.replace(/\s+/g, '_')}_Export.svg`;
  downloadStringAsFile(svgString, filename, 'image/svg+xml');
}
