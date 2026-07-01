'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SlidersHorizontal,
  ChevronDown,
  Search,
  RotateCcw,
  Container,
  Car,
  Package,
  Zap,
} from 'lucide-react';
import { useFilterStore, useUiStore } from '@/store';
import { cn } from '@/utils/cn';
import type { ContainerStatus, VehicleStatus, BreakBulkStatus } from '@/types';

const containerStatuses: { value: ContainerStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'EMPTY', label: 'Empty' },
  { value: 'OCCUPIED', label: 'Occupied' },
  { value: 'RESERVED', label: 'Reserved' },
  { value: 'MAINTENANCE', label: 'Maintenance' },
];

const vehicleStatuses: { value: VehicleStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'AVAILABLE', label: 'Available' },
  { value: 'OPERATING', label: 'Operating' },
  { value: 'OFFLINE', label: 'Offline' },
];

const breakBulkStatuses: { value: BreakBulkStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'stored', label: 'Stored' },
  { value: 'loading', label: 'Loading' },
  { value: 'unloading', label: 'Unloading' },
  { value: 'in-transit', label: 'In Transit' },
  { value: 'cleared', label: 'Cleared' },
];

const areas = [
  { value: 'all', label: 'All Areas' },
  { value: 'A1', label: 'Storage A1' },
  { value: 'A2', label: 'Storage A2' },
  { value: 'B1', label: 'Storage B1' },
  { value: 'B2', label: 'Storage B2' },
  { value: 'RoRo', label: 'RoRo Zone' },
  { value: 'BreakBulk', label: 'Break Bulk Zone' },
];

type AssetTab = 'containers' | 'vehicles' | 'breakbulk';

export function FilterPanel() {
  const { filters, setFilter, resetFilters, hasActiveFilters } = useFilterStore();
  const { filterPanelOpen, toggleFilterPanel } = useUiStore();
  const [assetTab, setAssetTab] = React.useState<AssetTab>('containers');
  const [areaFilter, setAreaFilter] = React.useState('all');

  const active = hasActiveFilters() || areaFilter !== 'all';

  const handleAreaChange = (value: string) => {
    setAreaFilter(value);
    setFilter('searchQuery', value === 'all' ? filters.searchQuery : value);
  };

  return (
    <div className="absolute top-4 left-4 z-30">
      {/* Collapsed trigger */}
      <motion.button
        onClick={toggleFilterPanel}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          'flex items-center gap-2 px-3 py-2 rounded-xl',
          'bg-surface-elevated/70 backdrop-blur-xl border border-white/[0.06] shadow-floating',
          'text-muted-foreground hover:text-white transition-colors',
          filterPanelOpen && 'text-white border-white/[0.1]'
        )}
      >
        <SlidersHorizontal size={14} />
        <span className="text-[10px] font-bold uppercase tracking-widest">Filters</span>
        {active && !filterPanelOpen && (
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        )}
        <motion.span
          animate={{ rotate: filterPanelOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <ChevronDown size={12} />
        </motion.span>
      </motion.button>

      {/* Expanded panel */}
      <AnimatePresence>
        {filterPanelOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="mt-2 w-72 bg-surface-elevated/80 backdrop-blur-xl border border-white/[0.06] rounded-xl shadow-modal overflow-hidden"
          >
            {/* Search */}
            <div className="p-3 border-b border-white/[0.04]">
              <div className="flex items-center gap-2 bg-background/60 border border-white/[0.04] rounded-lg px-2.5 py-1.5">
                <Search size={12} className="text-muted-foreground shrink-0" />
                <input
                  type="text"
                  value={filters.searchQuery}
                  onChange={(e) => setFilter('searchQuery', e.target.value)}
                  placeholder="Search assets..."
                  className="bg-transparent text-xs text-white placeholder-muted-foreground outline-none w-full"
                />
              </div>
            </div>

            {/* Asset type tabs */}
            <div className="flex border-b border-white/[0.04]">
              {([
                { id: 'containers' as const, icon: Container, label: 'Containers' },
                { id: 'vehicles' as const, icon: Car, label: 'Vehicles' },
                { id: 'breakbulk' as const, icon: Package, label: 'Cargo' },
              ]).map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setAssetTab(id)}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[10px] font-semibold uppercase tracking-wider transition-colors',
                    assetTab === id
                      ? 'text-white bg-white/[0.04]'
                      : 'text-muted-foreground hover:text-white hover:bg-white/[0.02]'
                  )}
                >
                  <Icon size={11} />
                  {label}
                </button>
              ))}
            </div>

            <div className="p-3 space-y-3">
              {/* Area */}
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1.5 block">
                  Area
                </label>
                <select
                  value={areaFilter}
                  onChange={(e) => handleAreaChange(e.target.value)}
                  className="w-full bg-background/60 border border-white/[0.04] rounded-lg px-2.5 py-1.5 text-xs text-white outline-none focus:border-white/[0.12] transition-colors"
                >
                  {areas.map((a) => (
                    <option key={a.value} value={a.value} className="bg-surface">
                      {a.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1.5 block">
                  Status
                </label>
                <div className="flex flex-wrap gap-1">
                  {assetTab === 'containers' &&
                    containerStatuses.map((s) => (
                      <FilterChip
                        key={s.value}
                        label={s.label}
                        active={filters.containerStatus === s.value}
                        onClick={() => setFilter('containerStatus', s.value)}
                      />
                    ))}
                  {assetTab === 'vehicles' &&
                    vehicleStatuses.map((s) => (
                      <FilterChip
                        key={s.value}
                        label={s.label}
                        active={filters.vehicleStatus === s.value}
                        onClick={() => setFilter('vehicleStatus', s.value)}
                      />
                    ))}
                  {assetTab === 'breakbulk' &&
                    breakBulkStatuses.map((s) => (
                      <FilterChip
                        key={s.value}
                        label={s.label}
                        active={filters.breakBulkStatus === s.value}
                        onClick={() => setFilter('breakBulkStatus', s.value)}
                      />
                    ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="pt-2 border-t border-white/[0.04] flex gap-2">
                <button
                  onClick={resetFilters}
                  className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[10px] font-semibold uppercase tracking-wider text-muted-foreground hover:text-white hover:bg-white/[0.04] transition-colors"
                >
                  <RotateCcw size={11} />
                  Reset
                </button>
                <button onClick={toggleFilterPanel} className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[10px] font-semibold uppercase tracking-wider bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                  <Zap size={11} />
                  Apply
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={cn(
        'px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider transition-colors',
        active
          ? 'bg-primary/15 text-primary border border-primary/25'
          : 'bg-white/[0.03] text-muted-foreground border border-transparent hover:text-white hover:bg-white/[0.06]'
      )}
    >
      {label}
    </motion.button>
  );
}
