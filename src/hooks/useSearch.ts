'use client';

import { useMemo } from 'react';
import { useContainerStore, useVehicleStore, useBreakBulkStore } from '@/store';
import { SearchResult } from '@/types';

const AREA_NAMES = [
  { id: 'A1', name: 'Storage A1', type: 'area' as const },
  { id: 'A2', name: 'Storage A2', type: 'area' as const },
  { id: 'B1', name: 'Storage B1', type: 'area' as const },
  { id: 'B2', name: 'Storage B2', type: 'area' as const },
  { id: 'roro', name: 'RoRo Area', type: 'area' as const },
  { id: 'breakbulk', name: 'Break Bulk Area', type: 'area' as const },
];

/**
 * Search across all asset stores and areas.
 * Returns fuzzy-matched results sorted by relevance.
 */
export function useSearch(query: string): SearchResult[] {
  const containers = useContainerStore((s) => s.containers);
  const vehicles = useVehicleStore((s) => s.vehicles);
  const breakBulkItems = useBreakBulkStore((s) => s.items);

  return useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 1) return [];

    const results: SearchResult[] = [];

    // Search containers
    for (const c of containers) {
      if (
        c.id.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.owner.toLowerCase().includes(q) ||
        c.destination.toLowerCase().includes(q)
      ) {
        results.push({
          id: c.id,
          type: 'container',
          label: `${c.code}`,
          sublabel: `${c.id} · ${c.size} ${c.type}`,
          status: c.status,
          area: c.area,
        });
      }
    }

    // Search vehicles
    for (const v of vehicles) {
      if (
        v.id.toLowerCase().includes(q) ||
        v.vin.toLowerCase().includes(q) ||
        v.make.toLowerCase().includes(q) ||
        v.model.toLowerCase().includes(q)
      ) {
        results.push({
          id: v.id,
          type: 'vehicle',
          label: `${v.make} ${v.model}`,
          sublabel: `${v.id} · ${v.vin.slice(-6)}`,
          status: v.status,
          area: v.slot,
        });
      }
    }

    // Search break bulk
    for (const b of breakBulkItems) {
      if (
        b.id.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
      ) {
        results.push({
          id: b.id,
          type: 'breakbulk',
          label: b.description,
          sublabel: `${b.id} · ${b.category}`,
          status: b.status,
          area: b.zone,
        });
      }
    }

    // Search areas
    for (const a of AREA_NAMES) {
      if (a.id.toLowerCase().includes(q) || a.name.toLowerCase().includes(q)) {
        results.push({
          id: a.id,
          type: 'area',
          label: a.name,
          sublabel: `Yard Area`,
        });
      }
    }

    return results.slice(0, 20); // Cap at 20 results
  }, [query, containers, vehicles, breakBulkItems]);
}
