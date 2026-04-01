import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BusinessCanvas, CanvasSection } from '../types/canvas';

interface CanvasStore {
  canvases: BusinessCanvas[];
  activeCanvasId: string | null;
  editingSection: string | null;
  
  // Canvas operations
  createCanvas: (name?: string) => string;
  deleteCanvas: (id: string) => void;
  updateCanvas: (id: string, updates: Partial<BusinessCanvas>) => void;
  setActiveCanvas: (id: string) => void;
  getActiveCanvas: () => BusinessCanvas | null;
  
  // Section operations
  updateSection: (canvasId: string, sectionId: string, content: string) => void;
  setEditingSection: (sectionId: string | null) => void;
  
  // Utility functions
  getCompletionRate: (canvasId?: string) => number;
  generateCanvasId: () => string;
}

const createDefaultCanvas = (id: string, name: string): BusinessCanvas => ({
  id,
  name,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  sections: {
    keyPartners: '',
    keyActivities: '',
    keyResources: '',
    valuePropositions: '',
    customerRelationships: '',
    channels: '',
    customerSegments: '',
    costStructure: '',
    revenueStreams: ''
  }
});

export const useCanvasStore = create<CanvasStore>()(
  persist(
    (set, get) => ({
      canvases: [],
      activeCanvasId: null,
      editingSection: null,

      createCanvas: (name) => {
        const id = get().generateCanvasId();
        const canvasName = name || `새 비즈니스 모델 #${get().canvases.length + 1}`;
        const newCanvas = createDefaultCanvas(id, canvasName);
        
        set((state) => ({
          canvases: [...state.canvases, newCanvas],
          activeCanvasId: id
        }));
        
        return id;
      },

      deleteCanvas: (id) => {
        set((state) => {
          const newCanvases = state.canvases.filter(canvas => canvas.id !== id);
          const newActiveCanvasId = state.activeCanvasId === id 
            ? (newCanvases.length > 0 ? newCanvases[0].id : null)
            : state.activeCanvasId;
          
          return {
            canvases: newCanvases,
            activeCanvasId: newActiveCanvasId,
            editingSection: null
          };
        });
      },

      updateCanvas: (id, updates) => {
        set((state) => ({
          canvases: state.canvases.map(canvas => 
            canvas.id === id 
              ? { ...canvas, ...updates, updatedAt: new Date().toISOString() }
              : canvas
          )
        }));
      },

      setActiveCanvas: (id) => {
        set({ activeCanvasId: id, editingSection: null });
      },

      getActiveCanvas: () => {
        const state = get();
        return state.canvases.find(canvas => canvas.id === state.activeCanvasId) || null;
      },

      updateSection: (canvasId, sectionId, content) => {
        set((state) => ({
          canvases: state.canvases.map(canvas =>
            canvas.id === canvasId
              ? {
                  ...canvas,
                  sections: {
                    ...canvas.sections,
                    [sectionId]: content
                  },
                  updatedAt: new Date().toISOString()
                }
              : canvas
          )
        }));
      },

      setEditingSection: (sectionId) => {
        set({ editingSection: sectionId });
      },

      getCompletionRate: (canvasId) => {
        const state = get();
        const canvas = canvasId 
          ? state.canvases.find(c => c.id === canvasId)
          : state.getActiveCanvas();
        
        if (!canvas) return 0;
        
        const sections = Object.values(canvas.sections);
        const filledSections = sections.filter(content => content.trim().length > 0);
        
        return Math.round((filledSections.length / sections.length) * 100);
      },

      generateCanvasId: () => {
        return `canvas_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      }
    }),
    {
      name: 'canvas-store',
      version: 1,
      onRehydrateStorage: () => (state) => {
        // Initialize with default canvas if none exists
        if (state && state.canvases.length === 0) {
          const defaultId = state.generateCanvasId();
          const defaultCanvas = createDefaultCanvas(defaultId, '나의 첫 번째 비즈니스 모델');
          state.canvases = [defaultCanvas];
          state.activeCanvasId = defaultId;
        }
      }
    }
  )
);