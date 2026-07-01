import { AreaInfo } from '@/types';
import { useUiStore } from '@/store';

/**
 * Mock Map Service
 * In a real environment, this would fetch yard layout, capacity, and occupancy data from the backend.
 */
export const mapService = {
  /**
   * Fetch occupancy and capacity statistics for a specific area.
   */
  async getAreaOccupancy(areaId: string): Promise<AreaInfo | null> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    // In a real app, this would be computed on the server based on live asset locations
    const baseInfo = {
      occupancy: Math.floor(Math.random() * 40) + 40,
      capacity: 1000,
      activeAssets: Math.floor(Math.random() * 200),
    };

    switch (areaId) {
      case 'storage':
        return { id: 'storage', name: 'Storage Area', type: 'storage', color: '#3b82f6', ...baseInfo };
      case 'roro':
        return { id: 'roro', name: 'RoRo Area', type: 'roro', color: '#22c55e', ...baseInfo, capacity: 500 };
      case 'breakbulk':
        return { id: 'breakbulk', name: 'Break Bulk Area', type: 'breakbulk', color: '#f59e0b', ...baseInfo, capacity: 200 };
      default:
        return null;
    }
  },

  /**
   * Fetch the yard layout structure (blocks, rows, limits).
   */
  async getYardLayout(): Promise<any> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      storageBlocks: ['A1', 'A2', 'B1', 'B2'],
      dimensions: {
        maxTier: 5,
        maxRow: 10,
        maxColumn: 20,
      }
    };
  }
};
