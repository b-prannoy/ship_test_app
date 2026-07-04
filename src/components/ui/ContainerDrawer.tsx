import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Clock, Info } from 'lucide-react';
import { useState } from 'react';
import { useUiStore } from '@/store';
import { containerService } from '@/services/containerService';
import { containerApi } from '@/services/api';
import { useToast } from '@/hooks/useToast';

export function ContainerDrawer() {
  const { selectedContainer, containerDrawerOpen, closeAllPanels } = useUiStore();
  const toast = useToast();
  const [isLoading, setIsLoading] = useState(false);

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
            <div className="flex items-center justify-center gap-2 text-[10px] font-medium text-muted-foreground bg-surface p-3 rounded-lg border border-white/[0.02] uppercase tracking-widest">
              <Clock className="w-3 h-3" />
              <span>Updated: {new Date(selectedContainer.lastUpdated).toLocaleString()}</span>
            </div>

            {/* Actions */}
            <div className="mt-auto pt-4 border-t border-white/[0.04]">
              <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-widest mb-3">Actions</p>
              <div className="flex gap-2">
                <button
                  onClick={async () => {
                    setIsLoading(true);
                    try {
                      const nextStatus = selectedContainer.status === 'EMPTY' ? 'RESERVED' : 'OCCUPIED';
                      await containerApi.updateStatus(selectedContainer.id, nextStatus);
                      toast.success('Status Update Sent', `Requesting status: ${nextStatus}`);
                    } catch (e) {
                      toast.error('Failed to update status', (e as Error).message);
                    } finally {
                      setIsLoading(false);
                    }
                  }}
                  disabled={isLoading}
                  className="flex-1 bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] text-white text-xs font-semibold py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Updating...' : 'Advance Status'}
                </button>
                <button
                  onClick={async () => {
                    setIsLoading(true);
                    try {
                      await containerApi.move(selectedContainer.id, 'B1', '1', '1', '1');
                      toast.success('Moved Container', 'Move event sent (B1-1-1)');
                    } catch (e) {
                      toast.error('Move failed', (e as Error).message);
                    } finally {
                      setIsLoading(false);
                    }
                  }}
                  disabled={isLoading}
                  className="flex-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 border border-blue-500/30 text-xs font-semibold py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Move to B1
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
