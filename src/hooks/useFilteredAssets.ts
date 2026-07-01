'use client';

import { useMemo } from 'react';
import { useContainerStore, useVehicleStore, useBreakBulkStore, useFilterStore } from '@/store';
import { Container, Vehicle, BreakBulkItem } from '@/types';

/**
 * Returns Sets of matching asset IDs based on current filter state.
 * Non-matching assets can be dimmed in the 3D scene.
 */
export function useFilteredAssets() {
  const containers = useContainerStore((s) => s.containers);
  const vehicles = useVehicleStore((s) => s.vehicles);
  const breakBulkItems = useBreakBulkStore((s) => s.items);
  const filters = useFilterStore((s) => s.filters);

  const filteredContainerIds = useMemo(() => {
    const ids = new Set<string>();
    for (const c of containers) {
      const matchStatus = filters.containerStatus === 'all' || c.status === filters.containerStatus;
      const matchSize = filters.containerSize === 'all' || c.size === filters.containerSize;
      const matchType = filters.containerType === 'all' || c.type === filters.containerType;
      const matchSearch =
        !filters.searchQuery ||
        c.id.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        c.area.toLowerCase().includes(filters.searchQuery.toLowerCase());
      if (matchStatus && matchSize && matchType && matchSearch) {
        ids.add(c.id);
      }
    }
    return ids;
  }, [containers, filters]);

  const filteredVehicleIds = useMemo(() => {
    const ids = new Set<string>();
    for (const v of vehicles) {
      const matchStatus = filters.vehicleStatus === 'all' || v.status === filters.vehicleStatus;
      const matchType = filters.vehicleType === 'all' || v.type === filters.vehicleType;
      const matchSearch =
        !filters.searchQuery ||
        v.id.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        v.vin.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        v.make.toLowerCase().includes(filters.searchQuery.toLowerCase());
      if (matchStatus && matchType && matchSearch) {
        ids.add(v.id);
      }
    }
    return ids;
  }, [vehicles, filters]);

  const filteredBreakBulkIds = useMemo(() => {
    const ids = new Set<string>();
    for (const b of breakBulkItems) {
      const matchStatus = filters.breakBulkStatus === 'all' || b.status === filters.breakBulkStatus;
      const matchCategory = filters.breakBulkCategory === 'all' || b.category === filters.breakBulkCategory;
      const matchSearch =
        !filters.searchQuery ||
        b.id.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        b.description.toLowerCase().includes(filters.searchQuery.toLowerCase());
      if (matchStatus && matchCategory && matchSearch) {
        ids.add(b.id);
      }
    }
    return ids;
  }, [breakBulkItems, filters]);

  const hasActiveFilters = useMemo(() => {
    return (
      filters.containerStatus !== 'all' ||
      filters.containerSize !== 'all' ||
      filters.containerType !== 'all' ||
      filters.vehicleStatus !== 'all' ||
      filters.vehicleType !== 'all' ||
      filters.breakBulkStatus !== 'all' ||
      filters.breakBulkCategory !== 'all' ||
      filters.searchQuery !== ''
    );
  }, [filters]);

  return {
    filteredContainerIds,
    filteredVehicleIds,
    filteredBreakBulkIds,
    hasActiveFilters,
  };
}
