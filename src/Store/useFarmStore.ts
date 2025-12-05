import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface FarmElement {
  id: string;
  type: 'building' | 'tree' | 'path' | 'house'; // Added 'house' explicitly
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
  // New: Metadata for right-click details
  metadata?: {
    description?: string;
    inventory?: string[];
  };
}

interface FarmState {
  elements: FarmElement[];
  meta: { acres: number; scale: number };
  ui: { mode: 'VIEW' | 'EDIT'; proximity: boolean; tool: 'CURSOR' | 'BRUSH' };
  
  // Actions
  addElement: (el: FarmElement) => void;
  // Updated: Now accepts any part of FarmElement (not just position)
  updateElement: (id: string, changes: Partial<FarmElement>) => void;
  toggleMode: () => void;
  toggleProximity: () => void;
  setTool: (tool: 'CURSOR' | 'BRUSH') => void;
}

export const useFarmStore = create<FarmState>()(
  persist(
    (set) => ({
      elements: [],
      meta: { acres: 1.0, scale: 5 },
      ui: { mode: 'EDIT', proximity: true, tool: 'CURSOR' },

      addElement: (el) => set((s) => ({ elements: [...s.elements, el] })),
      
      // logic updated to merge changes
      updateElement: (id, changes) => set((s) => ({
        elements: s.elements.map((el) => 
          el.id === id ? { ...el, ...changes } : el
        )
      })),

      toggleMode: () => set((s) => ({ 
        ui: { ...s.ui, mode: s.ui.mode === 'VIEW' ? 'EDIT' : 'VIEW' } 
      })),
      toggleProximity: () => set((s) => ({ 
        ui: { ...s.ui, proximity: !s.ui.proximity } 
      })),
      setTool: (tool) => set((s) => ({ ui: { ...s.ui, tool } })),
    }),
    { name: 'farm-save-data', storage: createJSONStorage(() => localStorage) }
  )
);