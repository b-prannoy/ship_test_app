import { create } from 'zustand';
import { Container } from '@/types';
import containersData from '@/data/containers.json';

interface ContainerStore {
  containers: Container[];
  selectedContainer: Container | null;
  setContainers: (containers: Container[]) => void;
  selectContainer: (container: Container | null) => void;
  getContainersByArea: (area: string) => Container[];
  getContainersByStatus: (status: Container['status']) => Container[];
  updateContainerLocally: (id: string, updates: Partial<Container>) => void;
}

export const useContainerStore = create<ContainerStore>((set, get) => ({
  containers: containersData,
  selectedContainer: null,

  setContainers: (containers) => set({ containers }),

  selectContainer: (container) => set({ selectedContainer: container }),

  updateContainerLocally: (id, updates) => set((state) => ({
    containers: state.containers.map(c => c.id === id ? { ...c, ...updates, lastUpdated: new Date().toISOString() } : c),
    selectedContainer: state.selectedContainer?.id === id ? { ...state.selectedContainer, ...updates, lastUpdated: new Date().toISOString() } : state.selectedContainer,
  })),

  getContainersByArea: (area) => {
    return get().containers.filter((c) => c.area === area);
  },

  getContainersByStatus: (status) => {
    return get().containers.filter((c) => c.status === status);
  },
}));
