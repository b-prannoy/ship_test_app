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
}

export const useVehicleStore = create<VehicleStore>((set, get) => ({
  vehicles: vehiclesData,
  selectedVehicle: null,

  setVehicles: (vehicles) => set({ vehicles }),

  selectVehicle: (vehicle) => set({ selectedVehicle: vehicle }),

  getVehiclesBySlot: (slotPrefix) => {
    return get().vehicles.filter((v) => v.slot.startsWith(slotPrefix));
  },

  getVehiclesByStatus: (status) => {
    return get().vehicles.filter((v) => v.status === status);
  },
}));
