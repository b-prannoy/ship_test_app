'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, Package, Activity } from 'lucide-react';
import { KpiChip } from './KpiChip';
import { useDashboardStats } from '@/hooks';
import { useUiStore } from '@/store';

/**
 * Floating KPI strip — draggable-ready architecture.
 * Position state in uiStore can drive absolute placement in a future phase.
 */
export function KpiStrip() {
  const stats = useDashboardStats();
  const kpiStripPosition = useUiStore((s) => s.kpiStripPosition);

  const positionStyle = kpiStripPosition
    ? { left: kpiStripPosition.x, top: kpiStripPosition.y }
    : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      data-draggable-panel="kpi-strip"
      style={positionStyle}
      className={
        kpiStripPosition
          ? 'absolute z-30 flex flex-wrap items-center gap-2 max-w-[calc(100%-2rem)]'
          : 'absolute top-4 left-1/2 -translate-x-1/2 z-30 flex flex-wrap items-center justify-center gap-2 max-w-[calc(100%-12rem)] px-4'
      }
    >
      <KpiChip label="Containers" value={stats.totalContainers} icon={Container} color="#3b82f6" delay={0} draggableId="kpi-containers" />
      <KpiChip label="Empty" value={stats.emptyContainers} icon={Container} color="#10b981" delay={0.05} draggableId="kpi-empty" />
      <KpiChip label="Occupied" value={stats.occupiedContainers} icon={Container} color="#ef4444" delay={0.1} draggableId="kpi-occupied" />
      <KpiChip label="Vehicles Active" value={stats.vehiclesOperating} icon={Activity} color="#f97316" delay={0.15} draggableId="kpi-vehicles" />
      <KpiChip label="Break Bulk" value={stats.breakBulkCount} icon={Package} color="#8b5cf6" delay={0.2} draggableId="kpi-breakbulk" />
    </motion.div>
  );
}
