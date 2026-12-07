import { create } from 'zustand';

interface UploadTask {
  id: string;
  file: File;
  progress: number; // 0 to 100
  status: 'uploading' | 'completed' | 'error';
  error?: string;
}

interface UploadState {
  tasks: UploadTask[];
  
  addTask: (file: File) => string;
  updateTaskProgress: (id: string, progress: number) => void;
  completeTask: (id: string) => void;
  failTask: (id: string, error: string) => void;
  clearCompleted: () => void;
}

export const useUploadStore = create<UploadState>((set) => ({
  tasks: [],
  
  addTask: (file) => {
    const id = `upload-${Date.now()}-${file.name}`;
    set((state) => ({
      tasks: [...state.tasks, { id, file, progress: 0, status: 'uploading' }]
    }));
    return id;
  },
  
  updateTaskProgress: (id, progress) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, progress } : t)
  })),
  
  completeTask: (id) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, progress: 100, status: 'completed' } : t)
  })),
  
  failTask: (id, error) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, status: 'error', error } : t)
  })),
  
  clearCompleted: () => set((state) => ({
    tasks: state.tasks.filter(t => t.status === 'uploading')
  }))
}));
