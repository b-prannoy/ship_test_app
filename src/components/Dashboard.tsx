'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { KpiStrip, FilterPanel, InspectorPanel } from '@/components/ui';
import { CameraControls } from '@/components/map/CameraControls';
import { Legend } from '@/components/ui/Legend';
import { TopNav } from '@/components/layout/TopNav';
import { SearchPalette } from '@/components/ui/SearchPalette';
import { MiniMap } from '@/components/ui/MiniMap';
import { DemoModeController } from '@/components/ui/DemoModeController';
import { KeyboardShortcutHint } from '@/components/ui/KeyboardShortcutHint';
import { SettingsPanel } from '@/components/ui/SettingsPanel';
import { useSimulation } from '@/hooks/useSimulation';
import { useUiStore } from '@/store';
import { useSettingsStore } from '@/store/settingsStore';

const YardScene = dynamic(() => import('@/components/map/YardScene').then((m) => m.YardScene), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
        <span className="text-xs text-muted-foreground font-medium tracking-wider uppercase">
          Initializing 3D Engine...
        </span>
      </div>
    </div>
  ),
});

/**
 * Map-first operations view — the 3D yard is the product.
 */
export function Dashboard() {
  const yardRef = useRef<HTMLDivElement>(null);
  const settingsPanelOpen = useUiStore((s) => s.settingsPanelOpen);
  const setSettingsPanelOpen = useUiStore((s) => s.setSettingsPanelOpen);
  const miniMapVisible = useSettingsStore((s) => s.miniMapVisible);

  // Start the live status simulation
  useSimulation();

  return (
    <div className="relative w-full h-screen bg-background overflow-hidden flex flex-col font-sans antialiased text-foreground selection:bg-primary/30">
      <TopNav />
      
      {/* 3D Yard — primary focus, fills the workspace */}
      <main className="relative flex-1">
        <motion.div
          ref={yardRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="absolute inset-3 rounded-2xl overflow-hidden border border-white/[0.04] bg-surface shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.04)]"
        >
          <YardScene />

          {/* Floating overlays — scoped to the yard frame */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <KpiStrip />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <FilterPanel />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Legend />
          </motion.div>
          
          {miniMapVisible && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <MiniMap />
            </motion.div>
          )}

          <DemoModeController />
          <SearchPalette />
          <CameraControls containerRef={yardRef} />
          <KeyboardShortcutHint />
          <InspectorPanel />
        </motion.div>
      </main>

      {/* Settings Panel */}
      <SettingsPanel
        isOpen={settingsPanelOpen}
        onClose={() => setSettingsPanelOpen(false)}
      />
    </div>
  );
}
