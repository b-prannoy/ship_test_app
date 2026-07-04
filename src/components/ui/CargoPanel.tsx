import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Package, Scale, Hash, User } from 'lucide-react';
import { useState } from 'react';
import { useUiStore } from '@/store';
import { breakBulkService } from '@/services/breakBulkService';
import { cargoApi } from '@/services/api';
import { useToast } from '@/hooks/useToast';

export function CargoPanel() {
  const { selectedBreakBulk, cargoPanelOpen, closeAllPanels } = useUiStore();
  const toast = useToast();
  const [isLoading, setIsLoading] = useState(false);

  return (
    <AnimatePresence>
      {cargoPanelOpen && selectedBreakBulk && (
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute bottom-4 right-4 w-96 bg-surface-elevated/95 backdrop-blur-xl rounded-2xl border border-white/[0.04] shadow-modal z-50 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-start justify-between p-5 border-b border-white/[0.04] bg-surface/50">
            <div>
              <div 
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest mb-3 border"
                style={{ 
                  backgroundColor: `${breakBulkService.getCategoryColor(selectedBreakBulk.category)}15`,
                  borderColor: `${breakBulkService.getCategoryColor(selectedBreakBulk.category)}30`,
                  color: breakBulkService.getCategoryColor(selectedBreakBulk.category)
                }}
              >
                {selectedBreakBulk.category.replace('-', ' ')}
              </div>
              <h2 className="text-white font-bold text-lg leading-tight tracking-tight">
                {selectedBreakBulk.description}
              </h2>
              <p className="text-[10px] font-mono text-muted-foreground mt-1 uppercase tracking-widest">ID: {selectedBreakBulk.id}</p>
            </div>
            <button
              onClick={closeAllPanels}
              className="p-1.5 rounded-md hover:bg-white/[0.04] text-muted-foreground hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Content */}
          <div className="p-5 grid grid-cols-2 gap-4">
            <div className="bg-surface p-4 rounded-xl border border-white/[0.04] shadow-inner">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Scale className="w-4 h-4" />
                <span className="text-[10px] font-semibold uppercase tracking-widest">Weight</span>
              </div>
              <p className="text-white font-bold text-lg">{selectedBreakBulk.weight}t</p>
            </div>
            
            <div className="bg-surface p-4 rounded-xl border border-white/[0.04] shadow-inner">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Hash className="w-4 h-4" />
                <span className="text-[10px] font-semibold uppercase tracking-widest">Pieces</span>
              </div>
              <p className="text-white font-bold text-lg">{selectedBreakBulk.pieces}</p>
            </div>

            <div className="col-span-2 bg-surface p-4 rounded-xl border border-white/[0.04] shadow-inner">
              <div className="flex items-center gap-2 text-muted-foreground mb-3">
                <Package className="w-4 h-4" />
                <span className="text-[10px] font-semibold uppercase tracking-widest">Dimensions (m)</span>
              </div>
              <div className="flex justify-between text-sm bg-surface-elevated/50 px-3 py-2 rounded-lg border border-white/[0.02]">
                <span className="text-muted-foreground">L: <span className="text-white font-bold">{selectedBreakBulk.dimensions.length}</span></span>
                <span className="text-muted-foreground/50">×</span>
                <span className="text-muted-foreground">W: <span className="text-white font-bold">{selectedBreakBulk.dimensions.width}</span></span>
                <span className="text-muted-foreground/50">×</span>
                <span className="text-muted-foreground">H: <span className="text-white font-bold">{selectedBreakBulk.dimensions.height}</span></span>
              </div>
            </div>

            <div className="col-span-2 flex items-center justify-between text-xs text-muted-foreground border-t border-white/[0.04] pt-4 mt-2">
              <div className="flex items-center gap-2 font-medium">
                <User className="w-3.5 h-3.5" />
                <span>{selectedBreakBulk.owner}</span>
              </div>
              <span className="uppercase text-[10px] tracking-widest font-bold">
                Zone: <span className="text-white">{selectedBreakBulk.zone}</span>
              </span>
            </div>

            {/* Actions */}
            <div className="col-span-2 mt-2 pt-4 border-t border-white/[0.04]">
              <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-widest mb-3">Actions</p>
              <div className="flex gap-2">
                <button
                  onClick={async () => {
                    setIsLoading(true);
                    try {
                      const nextStatus = selectedBreakBulk.status === 'stored' ? 'loading' : 'cleared';
                      await cargoApi.update(selectedBreakBulk.id, selectedBreakBulk.pieces, nextStatus);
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
                      await cargoApi.remove(selectedBreakBulk.id);
                      toast.success('Remove Sent', 'Requesting cargo removal');
                      closeAllPanels();
                    } catch (e) {
                      toast.error('Remove failed', (e as Error).message);
                    } finally {
                      setIsLoading(false);
                    }
                  }}
                  disabled={isLoading}
                  className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 text-xs font-semibold py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? '...' : 'Remove Cargo'}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
