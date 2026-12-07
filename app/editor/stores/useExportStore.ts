import { create } from 'zustand';

interface ExportState {
  isExportDialogOpen: boolean;
  openExportDialog: () => void;
  closeExportDialog: () => void;
}

export const useExportStore = create<ExportState>((set) => ({
  isExportDialogOpen: false,
  openExportDialog: () => set({ isExportDialogOpen: true }),
  closeExportDialog: () => set({ isExportDialogOpen: false }),
}));
