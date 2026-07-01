import { create } from 'zustand';
import { FilterState } from '@/types';

const defaultFilters: FilterState = {
  containerStatus: 'all',
  containerSize: 'all',
  containerType: 'all',
  vehicleStatus: 'all',
  vehicleType: 'all',
  breakBulkStatus: 'all',
  breakBulkCategory: 'all',
  searchQuery: '',
};

interface FilterStore {
  filters: FilterState;
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetFilters: () => void;
  hasActiveFilters: () => boolean;
}

export const useFilterStore = create<FilterStore>((set, get) => ({
  filters: defaultFilters,

  setFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    })),

  resetFilters: () => set({ filters: defaultFilters }),

  hasActiveFilters: () => {
    const { filters } = get();
    return Object.entries(filters).some(([key, value]) => {
      if (key === 'searchQuery') return value !== '';
      return value !== 'all';
    });
  },
}));
