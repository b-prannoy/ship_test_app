'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Layers } from 'lucide-react';
import { containerService } from '@/services/containerService';
import { vehicleService } from '@/services/vehicleService';
import { useUiStore } from '@/store';
import { ContainerStatus, VehicleStatus } from '@/types';
import { cn } from '@/utils/cn';

const containerStatuses: ContainerStatus[] = ['EMPTY', 'OCCUPIED', 'RESERVED', 'MAINTENANCE'];
const vehicleStatuses: VehicleStatus[] = ['AVAILABLE', 'OPERATING', 'OFFLINE'];

export function Legend() {
  const { legendCollapsed, toggleLegendCollapsed } = useUiStore();

  return (
    <div className="absolute bottom-4 left-4 z-20">
      <motion.button
        onClick={toggleLegendCollapsed}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          'flex items-center gap-2 px-3 py-2 rounded-xl',
          'bg-surface-elevated/70 backdrop-blur-xl border border-white/[0.06] shadow-floating',
          'text-muted-foreground hover:text-white transition-colors',
          !legendCollapsed && 'text-white border-white/[0.1]'
        )}
      >
        <Layers size={13} />
        <span className="text-[10px] font-bold uppercase tracking-widest">Legend</span>
        <motion.span animate={{ rotate: legendCollapsed ? 0 : 180 }} transition={{ duration: 0.25 }}>
          <ChevronDown size={12} />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {!legendCollapsed && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="mt-2 w-52 bg-surface-elevated/80 backdrop-blur-xl border border-white/[0.06] rounded-xl p-3 shadow-floating"
          >
            <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mb-2">
              Containers
            </p>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 mb-3">
              {containerStatuses.map((status) => (
                <div key={status} className="flex items-center gap-1.5">
                  <div
                    className="w-1.5 h-1.5 rounded shrink-0"
                    style={{
                      backgroundColor: containerService.getStatusColor(status),
                      boxShadow: `0 0 6px ${containerService.getStatusColor(status)}80`,
                    }}
                  />
                  <span className="text-[9px] text-muted-foreground font-semibold uppercase tracking-wider">
                    {containerService.getStatusLabel(status)}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mb-2">
              Vehicles
            </p>
            <div className="flex flex-col gap-1.5">
              {vehicleStatuses.map((status) => (
                <div key={status} className="flex items-center gap-1.5">
                  <div
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{
                      backgroundColor: vehicleService.getStatusColor(status),
                      boxShadow: `0 0 6px ${vehicleService.getStatusColor(status)}80`,
                    }}
                  />
                  <span className="text-[9px] text-muted-foreground font-semibold uppercase tracking-wider">
                    {vehicleService.getStatusLabel(status)}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
