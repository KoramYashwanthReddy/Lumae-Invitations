import { CanvasElement } from '../types';

export class AlignmentService {
  /**
   * Aligns a group of elements to a specific edge or center.
   * Returns a list of updated partial elements.
   */
  static alignElements(
    elements: CanvasElement[], 
    selectedIds: string[], 
    alignment: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom'
  ): { id: string; updates: Partial<CanvasElement> }[] {
    
    if (selectedIds.length < 2) return [];

    const selected = elements.filter(el => selectedIds.includes(el.id));
    
    // Find bounding box of all selected
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    selected.forEach(el => {
      if (el.x < minX) minX = el.x;
      if (el.y < minY) minY = el.y;
      if (el.x + el.width > maxX) maxX = el.x + el.width;
      if (el.y + el.height > maxY) maxY = el.y + el.height;
    });

    const centerX = minX + (maxX - minX) / 2;
    const centerY = minY + (maxY - minY) / 2;

    const updates: { id: string; updates: Partial<CanvasElement> }[] = [];

    selected.forEach(el => {
      let newX = el.x;
      let newY = el.y;

      switch (alignment) {
        case 'left': newX = minX; break;
        case 'right': newX = maxX - el.width; break;
        case 'center': newX = centerX - el.width / 2; break;
        case 'top': newY = minY; break;
        case 'bottom': newY = maxY - el.height; break;
        case 'middle': newY = centerY - el.height / 2; break;
      }

      updates.push({ id: el.id, updates: { x: newX, y: newY } });
    });

    return updates;
  }

  /**
   * Distributes elements evenly along an axis.
   */
  static distributeElements(
    elements: CanvasElement[],
    selectedIds: string[],
    axis: 'horizontal' | 'vertical'
  ): { id: string; updates: Partial<CanvasElement> }[] {
    
    if (selectedIds.length < 3) return [];

    const selected = elements.filter(el => selectedIds.includes(el.id));
    
    // Sort by position
    selected.sort((a, b) => axis === 'horizontal' ? a.x - b.x : a.y - b.y);

    const first = selected[0];
    const last = selected[selected.length - 1];
    
    const updates: { id: string; updates: Partial<CanvasElement> }[] = [];

    if (axis === 'horizontal') {
      const totalAvailableSpace = (last.x + last.width) - first.x;
      const totalElementWidths = selected.reduce((sum, el) => sum + el.width, 0);
      const gap = (totalAvailableSpace - totalElementWidths) / (selected.length - 1);

      let currentX = first.x;
      selected.forEach((el, index) => {
        if (index > 0 && index < selected.length - 1) {
          updates.push({ id: el.id, updates: { x: currentX } });
        }
        currentX += el.width + gap;
      });
    } else {
      const totalAvailableSpace = (last.y + last.height) - first.y;
      const totalElementHeights = selected.reduce((sum, el) => sum + el.height, 0);
      const gap = (totalAvailableSpace - totalElementHeights) / (selected.length - 1);

      let currentY = first.y;
      selected.forEach((el, index) => {
        if (index > 0 && index < selected.length - 1) {
          updates.push({ id: el.id, updates: { y: currentY } });
        }
        currentY += el.height + gap;
      });
    }

    return updates;
  }
}
