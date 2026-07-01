// ============================================================
// Container Service — Business logic layer
// ============================================================
// Currently uses local data. Replace implementations with
// apiClient calls when a backend becomes available.

import { Container, ApiResponse } from '@/types';
import containersData from '@/data/containers.json';

export const containerService = {
  async getAll(): Promise<ApiResponse<Container[]>> {
    // TODO: Replace with apiClient.get<Container[]>('/containers')
    return {
      data: containersData,
      success: true,
      message: 'Containers retrieved successfully',
      timestamp: new Date().toISOString(),
    };
  },

  async getById(id: string): Promise<ApiResponse<Container | null>> {
    const container = containersData.find((c) => c.id === id) || null;
    return {
      data: container,
      success: !!container,
      message: container ? 'Container found' : 'Container not found',
      timestamp: new Date().toISOString(),
    };
  },

  async getByArea(area: string): Promise<ApiResponse<Container[]>> {
    const filtered = containersData.filter((c) => c.area === area);
    return {
      data: filtered,
      success: true,
      message: `Containers in area ${area} retrieved`,
      timestamp: new Date().toISOString(),
    };
  },

  getStatusColor: (status: Container['status']): string => {
    switch (status) {
      case 'EMPTY':
        return '#10b981'; // success
      case 'OCCUPIED':
        return '#f43f5e'; // danger
      case 'RESERVED':
        return '#f59e0b'; // warning
      case 'MAINTENANCE':
        return '#a1a1aa'; // muted-foreground
      default:
        return '#27272a'; // border/muted
    }
  },

  getStatusLabel(status: Container['status']): string {
    const labels: Record<Container['status'], string> = {
      EMPTY: 'Empty',
      OCCUPIED: 'Occupied',
      RESERVED: 'Reserved',
      MAINTENANCE: 'Maintenance',
    };
    return labels[status];
  },
};
