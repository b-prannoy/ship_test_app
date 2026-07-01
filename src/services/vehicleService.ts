// ============================================================
// Vehicle Service — Business logic layer
// ============================================================

import { Vehicle, ApiResponse } from '@/types';
import vehiclesData from '@/data/vehicles.json';

export const vehicleService = {
  async getAll(): Promise<ApiResponse<Vehicle[]>> {
    return {
      data: vehiclesData,
      success: true,
      message: 'Vehicles retrieved successfully',
      timestamp: new Date().toISOString(),
    };
  },

  async getById(id: string): Promise<ApiResponse<Vehicle | null>> {
    const vehicle = vehiclesData.find((v) => v.id === id) || null;
    return {
      data: vehicle,
      success: !!vehicle,
      message: vehicle ? 'Vehicle found' : 'Vehicle not found',
      timestamp: new Date().toISOString(),
    };
  },

  getStatusColor(status: Vehicle['status']): string {
    const colors: Record<Vehicle['status'], string> = {
      AVAILABLE: '#3b82f6', // Info
      OPERATING: '#f59e0b', // Warning
      OFFLINE: '#a1a1aa',   // Muted
    };
    return colors[status];
  },

  getStatusLabel(status: Vehicle['status']): string {
    const labels: Record<Vehicle['status'], string> = {
      AVAILABLE: 'Available',
      OPERATING: 'Operating',
      OFFLINE: 'Offline',
    };
    return labels[status];
  },
};
