import { CanvasElement } from '../types';

export class LayoutEngine {
  /**
   * Applies auto layout logic to a container and its children.
   * Modifies elements in place (or returns partial updates)
   * This is a simplified version of Figma's auto layout engine.
   */
  static solveAutoLayout(container: CanvasElement, children: CanvasElement[]): { id: string; updates: Partial<CanvasElement> }[] {
    if (!container.layoutMode || container.layoutMode === 'none') {
      return [];
    }

    const updates: { id: string; updates: Partial<CanvasElement> }[] = [];
    
    let padding = [0, 0, 0, 0];
    if (typeof container.padding === 'number') {
      padding = [container.padding, container.padding, container.padding, container.padding];
    } else if (Array.isArray(container.padding) && container.padding.length === 4) {
      padding = container.padding;
    }
    const [pt, pr, pb, pl] = padding;
    
    const gap = container.gap || 0;
    
    let currentX = container.x + pl;
    let currentY = container.y + pt;

    // Filter out absolutely positioned elements if we support that later
    // Sort children by their DOM/layer order (assumes they are ordered correctly)
    
    let maxChildWidth = 0;
    let maxChildHeight = 0;
    
    if (container.layoutMode === 'horizontal') {
      children.forEach((child, index) => {
        let newX = currentX;
        let newY = container.y + pt;
        
        // Handle cross-axis alignment
        if (container.alignItems === 'center') {
          newY = container.y + pt + ((container.height - pt - pb - child.height) / 2);
        } else if (container.alignItems === 'end') {
          newY = container.y + container.height - pb - child.height;
        }

        updates.push({ id: child.id, updates: { x: newX, y: newY } });
        
        currentX += child.width + gap;
        if (child.height > maxChildHeight) maxChildHeight = child.height;
      });

      // Handle Hug Contents for container
      if (container.resizingMode?.width === 'hug') {
        const newWidth = (currentX - gap - (container.x + pl)) + pl + pr;
        updates.push({ id: container.id, updates: { width: newWidth } });
      }
      if (container.resizingMode?.height === 'hug') {
        const newHeight = maxChildHeight + pt + pb;
        updates.push({ id: container.id, updates: { height: newHeight } });
      }

    } else if (container.layoutMode === 'vertical') {
      children.forEach((child, index) => {
        let newX = container.x + pl;
        let newY = currentY;
        
        // Handle cross-axis alignment
        if (container.alignItems === 'center') {
          newX = container.x + pl + ((container.width - pl - pr - child.width) / 2);
        } else if (container.alignItems === 'end') {
          newX = container.x + container.width - pr - child.width;
        }

        updates.push({ id: child.id, updates: { x: newX, y: newY } });
        
        currentY += child.height + gap;
        if (child.width > maxChildWidth) maxChildWidth = child.width;
      });

      // Handle Hug Contents for container
      if (container.resizingMode?.height === 'hug') {
        const newHeight = (currentY - gap - (container.y + pt)) + pt + pb;
        updates.push({ id: container.id, updates: { height: newHeight } });
      }
      if (container.resizingMode?.width === 'hug') {
        const newWidth = maxChildWidth + pl + pr;
        updates.push({ id: container.id, updates: { width: newWidth } });
      }
    }

    return updates;
  }
}
