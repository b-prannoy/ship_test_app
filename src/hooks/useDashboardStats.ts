'use client';

import { useMemo } from 'react';
import { useContainerStore, useVehicleStore, useBreakBulkStore } from '@/store';
import { DashboardStats } from '@/types';

/**
 * Computes dashboard-level statistics from all stores.
 * Memoized to prevent unnecessary recalculations.
 */
export function useDashboardStats(): DashboardStats {
  const containers = useContainerStore((s) => s.containers);
  const vehicles = useVehicleStore((s) => s.vehicles);
  const breakBulkItems = useBreakBulkStore((s) => s.items);

  return useMemo(() => {
    return {
      totalContainers: containers.length,
      emptyContainers: containers.filter(c => c.status === 'EMPTY').length,
      occupiedContainers: containers.filter(c => c.status === 'OCCUPIED').length,
      reservedContainers: containers.filter(c => c.status === 'RESERVED').length,
      vehiclesAvailable: vehicles.filter(v => v.status === 'AVAILABLE').length,
      vehiclesOperating: vehicles.filter(v => v.status === 'OPERATING').length,
      breakBulkCount: breakBulkItems.length,
    };
  }, [containers, vehicles, breakBulkItems]);
}
