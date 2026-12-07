import { create } from 'zustand';
import { Template, TemplateCategory } from '../types';

interface TemplateState {
  templates: Template[];
  favorites: Set<string>;
  
  // Actions
  addTemplate: (template: Template) => void;
  toggleFavorite: (id: string) => void;
}

// Pre-seed with some dummy data representing a rich marketplace
const initialTemplates: Template[] = [
  {
    id: 'tpl-1',
    title: 'Modern Business Presentation',
    description: 'Clean and minimal presentation for corporate meetings.',
    category: 'Presentations',
    creator: 'Lumae Studio',
    thumbnailUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&auto=format&fit=crop&q=80',
    tags: ['business', 'minimal', 'corporate'],
    downloadCount: 15420,
    likeCount: 450,
    isPremium: false,
    dateAdded: new Date().toISOString(),
    pages: [
      {
        id: 'page-1',
        title: 'Title Slide',
        background: '#ffffff',
        elements: [
          {
            id: 'el-1',
            type: 'text',
            name: 'Title Text',
            parentId: null,
            x: 100,
            y: 200,
            width: 600,
            height: 100,
            rotation: 0,
            fill: '#1e293b',
            opacity: 1,
            isLocked: false,
            isHidden: false,
            text: 'Modern Business',
            fontSize: 64,
            fontWeight: 'bold',
            fontFamily: 'Inter',
            textAlign: 'center'
          }
        ]
      }
    ]
  },
  {
    id: 'tpl-2',
    title: 'Gradient Social Media Post',
    description: 'Vibrant gradient post for Instagram and Facebook.',
    category: 'Social Media',
    creator: 'Lumae Creators',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80',
    tags: ['social', 'gradient', 'vibrant'],
    downloadCount: 8900,
    likeCount: 1200,
    isPremium: true,
    dateAdded: new Date().toISOString(),
    pages: [
      {
        id: 'page-1',
        title: 'Post',
        background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
        elements: [
          {
            id: 'el-2',
            type: 'text',
            name: 'Announcement',
            parentId: null,
            x: 150,
            y: 300,
            width: 500,
            height: 80,
            rotation: 0,
            fill: '#ffffff',
            opacity: 1,
            isLocked: false,
            isHidden: false,
            text: 'Big Sale Today!',
            fontSize: 48,
            fontWeight: '800',
            fontFamily: 'Outfit',
            textAlign: 'center'
          }
        ]
      }
    ]
  }
];

export const useTemplateStore = create<TemplateState>((set) => ({
  templates: initialTemplates,
  favorites: new Set(),
  
  addTemplate: (template) => set((state) => ({ templates: [...state.templates, template] })),
  
  toggleFavorite: (id) => set((state) => {
    const nextFavorites = new Set(state.favorites);
    if (nextFavorites.has(id)) {
      nextFavorites.delete(id);
    } else {
      nextFavorites.add(id);
    }
    return { favorites: nextFavorites };
  })
}));
