'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Keyboard } from 'lucide-react';
import { KEYBOARD_SHORTCUTS } from '@/constants';
import { cn } from '@/utils/cn';

/**
 * Small floating button that shows a keyboard shortcut overlay.
 */
export function KeyboardShortcutHint() {
  const [open, setOpen] = useState(false);

  return (
    <div className="absolute bottom-4 left-4 z-20">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className={cn(
          'flex items-center justify-center w-8 h-8 rounded-lg',
          'bg-surface-elevated/70 backdrop-blur-xl border border-white/[0.06] shadow-floating',
          'text-muted-foreground hover:text-white transition-colors'
        )}
        title="Keyboard shortcuts"
        aria-label="Show keyboard shortcuts"
      >
        <Keyboard size={14} />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute bottom-12 left-0 w-56 bg-surface-elevated/95 backdrop-blur-2xl border border-white/[0.08] shadow-modal rounded-xl overflow-hidden"
          >
            <div className="px-3 py-2.5 border-b border-white/[0.04]">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Keyboard Shortcuts
              </p>
            </div>
            <div className="p-2 space-y-0.5">
              {KEYBOARD_SHORTCUTS.map((shortcut) => (
                <div
                  key={shortcut.key}
                  className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-white/[0.03] transition-colors"
                >
                  <span className="text-xs text-muted-foreground">{shortcut.description}</span>
                  <kbd className="text-[9px] font-mono font-bold text-white bg-white/[0.06] border border-white/[0.08] px-1.5 py-0.5 rounded">
                    {shortcut.key}
                  </kbd>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
