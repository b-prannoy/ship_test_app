// ============================================================
// Break Bulk Service — Business logic layer
// ============================================================

import { BreakBulkItem, ApiResponse } from '@/types';
import breakbulkData from '@/data/breakbulk.json';

export const breakBulkService = {
  async getAll(): Promise<ApiResponse<BreakBulkItem[]>> {
    return {
      data: breakbulkData,
      success: true,
      message: 'Break bulk items retrieved successfully',
      timestamp: new Date().toISOString(),
    };
  },

  async getById(id: string): Promise<ApiResponse<BreakBulkItem | null>> {
    const item = breakbulkData.find((b) => b.id === id) || null;
    return {
      data: item,
      success: !!item,
      message: item ? 'Item found' : 'Item not found',
      timestamp: new Date().toISOString(),
    };
  },

  getStatusColor(status: BreakBulkItem['status']): string {
    const colors: Record<BreakBulkItem['status'], string> = {
      stored: '#22c55e',
      loading: '#3b82f6',
      unloading: '#8b5cf6',
      'in-transit': '#f59e0b',
      cleared: '#6b7280',
    };
    return colors[status];
  },

  getCategoryColor(category: BreakBulkItem['category']): string {
    const colors: Record<BreakBulkItem['category'], string> = {
      steel: '#a1a1aa',
      timber: '#f59e0b', // warning
      machinery: '#3b82f6', // info
      'project-cargo': '#8b5cf6', // purple
      'wind-blades': '#10b981', // success
      general: '#a1a1aa', // muted
    };
    return colors[category];
  },

  getStatusLabel(status: BreakBulkItem['status']): string {
    const labels: Record<BreakBulkItem['status'], string> = {
      stored: 'Stored',
      loading: 'Loading',
      unloading: 'Unloading',
      'in-transit': 'In Transit',
      cleared: 'Cleared',
    };
    return labels[status];
  },
};
