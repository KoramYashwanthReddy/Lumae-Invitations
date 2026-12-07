export type ElementType = 
  | "text" 
  | "rect" 
  | "circle" 
  | "triangle" 
  | "arrow" 
  | "image" 
  | "sticker"
  | "group"
  | "frame"
  | "vector"
  | "video"
  | "audio"
  | "icon"
  | "svg";

export interface CanvasElement {
  id: string;
  type: ElementType;
  name: string; // Used for Layer Naming in Layer Panel
  parentId: string | null; // Null for root level elements, id for nested ones
  
  // Layout & Bounds
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  
  // Styling
  fill: string;
  stroke?: string;
  strokeWidth?: number;
  opacity: number;
  
  // State
  isLocked: boolean;
  isHidden: boolean; // Hide/Show layers
  
  // Type-specific properties
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
  fontStyle?: string;
  textDecoration?: string;
  textAlign?: "left" | "center" | "right";
  src?: string;
  svgPath?: string;
  
  // Badges & Metadata
  tags?: string[];
  hasEffects?: boolean;
  // Component System
  // Component System
  isComponent?: boolean; // Is this a Main Component?
  componentId?: string;  // If this is an Instance, points to the Main Component ID
  overrides?: ComponentOverride[]; // Overrides applied to this instance (text, color, etc.)
  variantProperties?: Record<string, string>; // E.g., { "State": "Hover", "Size": "Small" }

  // Auto Layout System
  layoutMode?: 'none' | 'horizontal' | 'vertical' | 'wrap';
  padding?: number | [number, number, number, number]; // top, right, bottom, left
  gap?: number;
  alignItems?: 'start' | 'center' | 'end' | 'space-between';
  justifyContent?: 'start' | 'center' | 'end' | 'space-between';
  
  // Constraints & Resizing
  constraints?: {
    horizontal: 'left' | 'right' | 'center' | 'stretch' | 'scale';
    vertical: 'top' | 'bottom' | 'center' | 'stretch' | 'scale';
  };
  resizingMode?: {
    width: 'fixed' | 'hug' | 'fill';
    height: 'fixed' | 'hug' | 'fill';
  };
}

export type OverrideType = 'text' | 'fill' | 'stroke' | 'visibility' | 'opacity';

export interface ComponentOverride {
  targetLayerId: string; // The relative ID of the inner layer within the component
  type: OverrideType;
  value: any;
}

export interface DesignToken {
  id: string;
  name: string;
  type: 'color' | 'typography' | 'spacing' | 'radius' | 'shadow';
  value: string;
}

export interface PageData {
  id: string;
  title: string;
  background: string;
  elements: CanvasElement[];
  masterPageId?: string; // Links to a master page for shared layout
  section?: string; // E.g., 'Chapter 1'
  notes?: string;
}

export interface HistoryEntry {
  id: string;
  timestamp: string;
  description: string;
  pagesState: PageData[];
}

export interface VersionSnapshot {
  id: string;
  name: string;
  timestamp: string;
  pagesState: PageData[];
}

export interface Document {
  id: string;
  title: string;
  pages: PageData[];
  activePageIndex: number;
  history: HistoryEntry[];
  historyPointer: number;
  versions: VersionSnapshot[];
  metadata?: {
    author?: string;
    description?: string;
    tags?: string[];
    createdDate?: string;
    modifiedDate?: string;
  };
}

export type AssetType = 'image' | 'video' | 'audio' | 'svg' | 'sticker' | 'illustration' | 'background';

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  url: string; // Base64 or external URL
  thumbnailUrl?: string; // Optional lower-res for grid
  sizeBytes: number;
  dateAdded: string;
  width?: number;
  height?: number;
  tags: string[];
  folderId: string | null;
  isFavorite: boolean;
}

export interface AssetFolder {
  id: string;
  name: string;
  parentId: string | null;
}

export type TemplateCategory = 'Presentations' | 'Social Media' | 'Posters' | 'Invitations' | 'Business Cards' | 'Brochures';

export interface Template {
  id: string;
  title: string;
  description: string;
  category: TemplateCategory;
  creator: string;
  thumbnailUrl: string;
  pages: PageData[]; // The core document structure
  tags: string[];
  downloadCount: number;
  likeCount: number;
  isPremium: boolean;
  dateAdded: string;
}
export interface Collaborator {
  id: string;
  name: string;
  color: string;
  cursor?: { x: number; y: number };
  selectedElementId?: string;
}

export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  text: string;
  timestamp: string;
  resolved: boolean;
}
