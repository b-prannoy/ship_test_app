import { create } from 'zustand';
import { Vehicle } from '@/types';
import vehiclesData from '@/data/vehicles.json';

interface VehicleStore {
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | null;
  setVehicles: (vehicles: Vehicle[]) => void;
  selectVehicle: (vehicle: Vehicle | null) => void;
  getVehiclesBySlot: (slotPrefix: string) => Vehicle[];
  getVehiclesByStatus: (status: Vehicle['status']) => Vehicle[];
  updateVehicleLocally: (id: string, updates: Partial<Vehicle>) => void;
}

export const useVehicleStore = create<VehicleStore>((set, get) => ({
  vehicles: vehiclesData,
  selectedVehicle: null,

  setVehicles: (vehicles) => set({ vehicles }),

  selectVehicle: (vehicle) => set({ selectedVehicle: vehicle }),

  updateVehicleLocally: (id, updates) => set((state) => ({
    vehicles: state.vehicles.map(v => v.id === id ? { ...v, ...updates } : v),
    selectedVehicle: state.selectedVehicle?.id === id ? { ...state.selectedVehicle, ...updates } : state.selectedVehicle,
  })),

  getVehiclesBySlot: (slotPrefix) => {
    return get().vehicles.filter((v) => v.slot.startsWith(slotPrefix));
  },

  getVehiclesByStatus: (status) => {
    return get().vehicles.filter((v) => v.status === status);
  },
}));
