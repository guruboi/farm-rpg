import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface FarmElement {
  id: string;
  type: 'building' | 'tree' | 'path' | 'house' | 'motor_room' | 'borewell' | 'well' | 'godown' | 'fence' | 'gate' | 'plant' | 'coconut_tree' | 'fruit_tree' | 'vegetable' | 'path_element';
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
  rotation?: number;
  // New: Metadata for right-click details
  metadata?: {
    description?: string;
    inventory?: string[];
    size?: string; // e.g. "10 cents", "5x5 ft"
    spacing?: string; // for trees: e.g. "2ft x 2ft"
    planted_date?: string;
    growth_stage?: string;
    water_level?: string;
    capacity?: string;
  };
}

export interface Farm {
  id: string;
  name: string;
  description: string;
  area: number; // in acres
  imageUrl?: string;
  createdAt: string;
}

interface FarmState {
  farms: Farm[];
  currentFarmId: string | null;
  elements: FarmElement[];
  meta: { acres: number; scale: number };
  ui: { 
    mode: 'VIEW' | 'EDIT'; 
    proximity: boolean; 
    tool: 'CURSOR' | 'PATH' | 'BRUSH' | 'FENCE' | 'TREE_PLANTER';
    selectedTreeSpacing?: string;
  };
  
  // Actions
  addElement: (el: FarmElement) => void;
  // Updated: Now accepts any part of FarmElement (not just position)
  updateElement: (id: string, changes: Partial<FarmElement>) => void;
  removeElement: (id: string) => void;
  toggleMode: () => void;
  toggleProximity: () => void;
  setTool: (tool: 'CURSOR' | 'PATH' | 'BRUSH' | 'FENCE' | 'TREE_PLANTER') => void;
  setCurrentFarm: (farmId: string) => void;
  addFarm: (farm: Omit<Farm, 'id' | 'createdAt'>) => void;
  updateFarm: (farmId: string, changes: Partial<Farm>) => void;
  setSelectedTreeSpacing: (spacing: string) => void;
}

export const useFarmStore = create<FarmState>()(
  persist(
    (set, get) => ({
      farms: [],
      currentFarmId: null,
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
      
      removeElement: (id) => set((s) => ({
        elements: s.elements.filter(el => el.id !== id)
      })),
      
      toggleMode: () => set((s) => ({ 
        ui: { ...s.ui, mode: s.ui.mode === 'VIEW' ? 'EDIT' : 'VIEW' } 
      })),
      toggleProximity: () => set((s) => ({ 
        ui: { ...s.ui, proximity: !s.ui.proximity } 
      })),
      setTool: (tool) => set((s) => ({ ui: { ...s.ui, tool } })),
      setCurrentFarm: (farmId) => set({ currentFarmId: farmId }),
      addFarm: (farm) => set((s) => ({
        farms: [...s.farms, { ...farm, id: Date.now().toString(), createdAt: new Date().toISOString() }]
      })),
      updateFarm: (farmId, changes) => set((s) => ({
        farms: s.farms.map(farm => 
          farm.id === farmId ? { ...farm, ...changes } : farm
        )
      })),
      setSelectedTreeSpacing: (spacing) => set((s) => ({ 
        ui: { ...s.ui, selectedTreeSpacing: spacing } 
      })),
    }),
    { name: 'farm-save-data', storage: createJSONStorage(() => localStorage) }
  )
);