'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Square, Radio } from 'lucide-react';
import { useSettingsStore } from '@/store/settingsStore';
import { cn } from '@/utils/cn';

/**
 * Floating Demo Mode indicator with play/pause/stop controls.
 * Only visible when demo mode is enabled.
 */
export function DemoModeController() {
  const demoMode = useSettingsStore((s) => s.demoMode);
  const demoPaused = useSettingsStore((s) => s.demoPaused);
  const setDemoPaused = useSettingsStore((s) => s.setDemoPaused);
  const setDemoMode = useSettingsStore((s) => s.setDemoMode);

  return (
    <AnimatePresence>
      {demoMode && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="absolute top-16 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-elevated/80 backdrop-blur-xl border border-emerald-500/20 shadow-floating"
          role="status"
          aria-label="Demo mode active"
        >
          {/* Pulsing dot */}
          <div className="relative">
            <div className={cn(
              'w-2 h-2 rounded-full',
              demoPaused ? 'bg-amber-400' : 'bg-emerald-400'
            )} />
            {!demoPaused && (
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            )}
          </div>

          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 select-none">
            {demoPaused ? 'Demo Paused' : 'Demo Mode'}
          </span>

          <div className="flex items-center gap-0.5 ml-1">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setDemoPaused(!demoPaused)}
              className={cn(
                'p-1 rounded-md transition-colors',
                'text-muted-foreground hover:text-white hover:bg-white/[0.06]'
              )}
              title={demoPaused ? 'Resume' : 'Pause'}
              aria-label={demoPaused ? 'Resume demo' : 'Pause demo'}
            >
              {demoPaused ? <Play size={12} /> : <Pause size={12} />}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setDemoMode(false)}
              className="p-1 rounded-md text-muted-foreground hover:text-danger hover:bg-danger/10 transition-colors"
              title="Stop Demo"
              aria-label="Stop demo mode"
            >
              <Square size={12} />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
