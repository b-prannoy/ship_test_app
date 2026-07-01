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
}

export const useContainerStore = create<ContainerStore>((set, get) => ({
  containers: containersData,
  selectedContainer: null,

  setContainers: (containers) => set({ containers }),

  selectContainer: (container) => set({ selectedContainer: container }),

  getContainersByArea: (area) => {
    return get().containers.filter((c) => c.area === area);
  },

  getContainersByStatus: (status) => {
    return get().containers.filter((c) => c.status === status);
  },
}));
