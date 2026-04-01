import { create } from 'zustand';

interface LayoutStore {
  leftSidebarVisible: boolean;
  rightSidebarVisible: boolean;
  
  // Actions
  toggleLeftSidebar: () => void;
  toggleRightSidebar: () => void;
  setLeftSidebar: (visible: boolean) => void;
  setRightSidebar: (visible: boolean) => void;
}

export const useLayoutStore = create<LayoutStore>((set) => ({
  leftSidebarVisible: true,
  rightSidebarVisible: true,

  toggleLeftSidebar: () =>
    set((state) => ({ leftSidebarVisible: !state.leftSidebarVisible })),

  toggleRightSidebar: () =>
    set((state) => ({ rightSidebarVisible: !state.rightSidebarVisible })),

  setLeftSidebar: (visible) =>
    set({ leftSidebarVisible: visible }),

  setRightSidebar: (visible) =>
    set({ rightSidebarVisible: visible })
}));