import { create } from 'zustand';
import { BreakBulkItem } from '@/types';
import breakbulkData from '@/data/breakbulk.json';

interface BreakBulkStore {
  items: BreakBulkItem[];
  selectedItem: BreakBulkItem | null;
  setItems: (items: BreakBulkItem[]) => void;
  selectItem: (item: BreakBulkItem | null) => void;
  getItemsByZone: (zone: string) => BreakBulkItem[];
  getItemsByCategory: (category: BreakBulkItem['category']) => BreakBulkItem[];
  getItemsByStatus: (status: BreakBulkItem['status']) => BreakBulkItem[];
  updateItemLocally: (id: string, updates: Partial<BreakBulkItem>) => void;
  removeItemLocally: (id: string) => void;
}

export const useBreakBulkStore = create<BreakBulkStore>((set, get) => ({
  items: breakbulkData,
  selectedItem: null,

  setItems: (items) => set({ items }),

  selectItem: (item) => set({ selectedItem: item }),

  updateItemLocally: (id, updates) => set((state) => ({
    items: state.items.map(i => i.id === id ? { ...i, ...updates } : i),
    selectedItem: state.selectedItem?.id === id ? { ...state.selectedItem, ...updates } : state.selectedItem,
  })),

  removeItemLocally: (id) => set((state) => ({
    items: state.items.filter(i => i.id !== id),
    selectedItem: state.selectedItem?.id === id ? null : state.selectedItem,
  })),

  getItemsByZone: (zone) => {
    return get().items.filter((i) => i.zone === zone);
  },

  getItemsByCategory: (category) => {
    return get().items.filter((i) => i.category === category);
  },

  getItemsByStatus: (status) => {
    return get().items.filter((i) => i.status === status);
  },
}));
