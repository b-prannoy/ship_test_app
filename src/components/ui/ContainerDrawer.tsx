import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Clock, Info } from 'lucide-react';
import { useUiStore } from '@/store';
import { containerService } from '@/services/containerService';

export function ContainerDrawer() {
  const { selectedContainer, containerDrawerOpen, closeAllPanels } = useUiStore();

  return (
    <AnimatePresence>
      {containerDrawerOpen && selectedContainer && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute top-0 right-0 h-full w-80 bg-background/80 backdrop-blur-3xl border-l border-white/[0.08] shadow-[0_0_80px_rgba(0,0,0,0.8)] z-50 flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/[0.04]">
            <div>
              <h2 className="text-white font-bold flex items-center gap-2">
                <Info className="w-4 h-4 text-primary" strokeWidth={2.5} />
                Container Details
              </h2>
              <p className="text-xs text-muted-foreground mt-1 font-mono">{selectedContainer.id}</p>
            </div>
            <button
              onClick={closeAllPanels}
              className="p-1.5 rounded-md hover:bg-white/[0.04] text-muted-foreground hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Content */}
          <div className="p-5 flex-1 overflow-y-auto flex flex-col gap-6 scrollbar-thin">
            {/* Status */}
            <div>
              <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-widest mb-2">Status</p>
              <div 
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-surface border shadow-sm"
                style={{ borderColor: `${containerService.getStatusColor(selectedContainer.status)}40` }}
              >
                <div 
                  className="w-2 h-2 rounded-full shadow-sm" 
                  style={{ 
                    backgroundColor: containerService.getStatusColor(selectedContainer.status),
                    boxShadow: `0 0 8px ${containerService.getStatusColor(selectedContainer.status)}80`
                  }} 
                />
                <span 
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: containerService.getStatusColor(selectedContainer.status) }}
                >
                  {containerService.getStatusLabel(selectedContainer.status)}
                </span>
              </div>
            </div>

            {/* Position */}
            <div>
              <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-widest mb-2">Yard Position</p>
              <div className="bg-surface rounded-lg p-3 border border-white/[0.04] shadow-inner">
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3 w-full text-muted-foreground">
                    <div className="flex justify-between items-center border-b border-white/[0.04] pb-1">
                      <span className="text-[10px] uppercase tracking-wider font-semibold">Area</span>
                      <span className="font-bold text-white text-xs">{selectedContainer.area}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/[0.04] pb-1">
                      <span className="text-[10px] uppercase tracking-wider font-semibold">Row</span>
                      <span className="font-bold text-white text-xs">{selectedContainer.row}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/[0.04] pb-1">
                      <span className="text-[10px] uppercase tracking-wider font-semibold">Col</span>
                      <span className="font-bold text-white text-xs">{selectedContainer.column}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/[0.04] pb-1">
                      <span className="text-[10px] uppercase tracking-wider font-semibold">Tier</span>
                      <span className="font-bold text-white text-xs">{selectedContainer.tier}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info */}
            <div>
              <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-widest mb-2">Specifications</p>
              <div className="space-y-3 text-xs text-muted-foreground bg-surface rounded-lg p-4 border border-white/[0.04]">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Owner</span>
                  <span className="font-bold text-white">{selectedContainer.owner}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Size & Type</span>
                  <span className="font-bold text-white">{selectedContainer.size} {selectedContainer.type}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Weight</span>
                  <span className="font-bold text-white">{selectedContainer.weight}t</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Destination</span>
                  <span className="font-bold text-white">{selectedContainer.destination}</span>
                </div>
              </div>
            </div>
            
            {/* Timestamp */}
            <div className="mt-auto flex items-center justify-center gap-2 text-[10px] font-medium text-muted-foreground bg-surface p-3 rounded-lg border border-white/[0.02] uppercase tracking-widest">
              <Clock className="w-3 h-3" />
              <span>Updated: {new Date(selectedContainer.lastUpdated).toLocaleString()}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
