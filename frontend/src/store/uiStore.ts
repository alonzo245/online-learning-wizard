import { create } from 'zustand';

interface UIState {
  isFormDirty: boolean;
  setIsFormDirty: (dirty: boolean) => void;
  reset: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isFormDirty: false,
  setIsFormDirty: (dirty) => {
    set({ isFormDirty: dirty });
    console.log('[uiStore] setIsFormDirty:', dirty);
  },
  reset: () => {
    set({ isFormDirty: false });
    console.log('[uiStore] reset');
  },
}));
