'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Minimize2, Maximize2 } from 'lucide-react';
import { useCameraStore, useUiStore } from '@/store';
import { cn } from '@/utils/cn';

const ZONES = [
  { id: 'storage', label: 'Storage', color: '#3b82f6', x: 20, y: 15, width: 45, height: 35 },
  { id: 'roro', label: 'RoRo', color: '#22c55e', x: 68, y: 15, width: 25, height: 35 },
  { id: 'breakbulk', label: 'Break Bulk', color: '#f59e0b', x: 20, y: 55, width: 73, height: 25 },
];

export function MiniMap() {
  const [collapsed, setCollapsed] = React.useState(false);
  const { focusOnArea } = useCameraStore();
  const { selectedArea, selectArea } = useUiStore();

  const handleZoneClick = (zoneId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const typeMap: Record<string, 'storage' | 'roro' | 'breakbulk'> = {
      storage: 'storage',
      roro: 'roro',
      breakbulk: 'breakbulk'
    };
    
    // Select the area so Inspector updates
    selectArea({
      id: zoneId,
      name: ZONES.find(z => z.id === zoneId)?.label || zoneId,
      type: typeMap[zoneId],
      occupancy: Math.floor(Math.random() * 40) + 40,
      capacity: 1000,
      activeAssets: Math.floor(Math.random() * 200),
      color: ZONES.find(z => z.id === zoneId)?.color || '#3b82f6'
    });
    
    focusOnArea(zoneId);
  };

  return (
    <div className="absolute bottom-4 left-4 z-20">
      <AnimatePresence initial={false} mode="wait">
        {collapsed ? (
          <motion.button
            key="collapsed"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCollapsed(false)}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-surface-elevated/70 backdrop-blur-xl border border-white/[0.06] shadow-floating text-muted-foreground hover:text-white transition-colors"
          >
            <Map size={16} />
          </motion.button>
        ) : (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-48 bg-surface-elevated/70 backdrop-blur-xl border border-white/[0.06] rounded-xl shadow-floating overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.04]">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                <Map size={10} />
                Terminal Map
              </span>
              <button
                onClick={() => setCollapsed(true)}
                className="text-muted-foreground hover:text-white transition-colors p-0.5 rounded-sm hover:bg-white/10"
              >
                <Minimize2 size={12} />
              </button>
            </div>

            <div className="p-2 h-32 relative">
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" className="bg-black/20 rounded-lg">
                {ZONES.map((zone) => {
                  const isSelected = selectedArea?.id === zone.id;
                  return (
                    <g key={zone.id} onClick={(e) => handleZoneClick(zone.id, e)} className="cursor-pointer">
                      <rect
                        x={zone.x}
                        y={zone.y}
                        width={zone.width}
                        height={zone.height}
                        fill={isSelected ? `${zone.color}40` : `${zone.color}15`}
                        stroke={isSelected ? zone.color : `${zone.color}40`}
                        strokeWidth={isSelected ? 1.5 : 0.5}
                        rx="2"
                        className="transition-all duration-300 hover:fill-opacity-50"
                        style={{ fillOpacity: isSelected ? 0.6 : 0.3 }}
                      />
                      <text
                        x={zone.x + zone.width / 2}
                        y={zone.y + zone.height / 2}
                        fill={isSelected ? '#fff' : zone.color}
                        fontSize="6"
                        fontWeight="bold"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="pointer-events-none"
                      >
                        {zone.label}
                      </text>
                    </g>
                  );
                })}
                {/* Simplified road network lines */}
                <path d="M 10 50 L 95 50" stroke="#333" strokeWidth="2" fill="none" />
                <path d="M 65 10 L 65 90" stroke="#333" strokeWidth="1.5" fill="none" />
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
