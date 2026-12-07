import { create } from 'zustand';

interface PresentationState {
  isPlaying: boolean;
  mode: 'standard' | 'presenter';
  currentIndex: number;
  isBlackScreen: boolean;
  
  startPresentation: (startIndex: number, mode?: 'standard' | 'presenter') => void;
  exitPresentation: () => void;
  nextSlide: (maxSlides: number) => void;
  prevSlide: () => void;
  goToSlide: (index: number) => void;
  toggleBlackScreen: () => void;
}

export const usePresentationStore = create<PresentationState>((set, get) => ({
  isPlaying: false,
  mode: 'standard',
  currentIndex: 0,
  isBlackScreen: false,

  startPresentation: (startIndex = 0, mode = 'standard') => 
    set({ isPlaying: true, mode, currentIndex: startIndex, isBlackScreen: false }),
    
  exitPresentation: () => 
    set({ isPlaying: false, isBlackScreen: false }),

  nextSlide: (maxSlides: number) => {
    const { currentIndex } = get();
    if (currentIndex < maxSlides - 1) {
      set({ currentIndex: currentIndex + 1, isBlackScreen: false });
    }
  },

  prevSlide: () => {
    const { currentIndex } = get();
    if (currentIndex > 0) {
      set({ currentIndex: currentIndex - 1, isBlackScreen: false });
    }
  },

  goToSlide: (index: number) => 
    set({ currentIndex: index, isBlackScreen: false }),

  toggleBlackScreen: () => 
    set((state) => ({ isBlackScreen: !state.isBlackScreen }))
}));
