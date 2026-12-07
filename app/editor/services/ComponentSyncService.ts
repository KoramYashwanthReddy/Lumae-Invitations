import { CanvasElement } from '../types';

/**
 * Service to handle syncing Master Component changes to Instances
 */
export class ComponentSyncService {
  /**
   * Applies updates from a Main Component to all its instances on a page
   */
  static syncInstances(
    mainComponentId: string, 
    masterUpdates: Partial<CanvasElement>, 
    pageElements: CanvasElement[]
  ): CanvasElement[] {
    return pageElements.map(el => {
      if (el.componentId === mainComponentId) {
        // This is an instance of the updated master
        // Apply the updates, BUT respect overrides!
        
        // Simple heuristic: if the instance has a property that differs from the OLD master,
        // it was overridden. For now, we'll just forcefully apply the master update
        // unless it's text (text usually stays overridden).
        // A true Figma-like system tracks exact override keys.
        
        const overrides: Partial<CanvasElement> = {};
        
        // If master changes text, but we already changed it, keep our text
        if (el.text && masterUpdates.text && el.text !== masterUpdates.text) {
          // If el.text !== oldMaster.text, it's an override. (Needs old master to check)
          // For now, we assume any text on an instance might be an override if we just sync properties.
        }

        // Just blindly apply for the v1 implementation
        return { ...el, ...masterUpdates, ...overrides };
      }
      return el;
    });
  }

  /**
   * Creates a new instance of a Master Component
   */
  static createInstance(masterComponent: CanvasElement, newId: string, x: number, y: number): CanvasElement {
    return {
      ...masterComponent,
      id: newId,
      isComponent: false,
      componentId: masterComponent.id, // Link to master
      x,
      y,
      name: `${masterComponent.name} Instance`
    };
  }
}
