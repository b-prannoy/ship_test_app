'use client';

import React, { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RotateCcw,
  ArrowDown,
  Box,
  Maximize2,
  Minimize2,
  Move3D,
  MapPin,
  ChevronUp,
} from 'lucide-react';
import { useCameraStore } from '@/store/cameraStore';
import { CAMERA_PRESETS } from '@/constants';
import { cn } from '@/utils/cn';

interface CameraControlsProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function CameraControls({ containerRef }: CameraControlsProps) {
  const { resetCamera, setTopView, setPerspectiveView, fitEntireYard, goToPreset } = useCameraStore();
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const [showPresets, setShowPresets] = useState(false);

  const toggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, [containerRef]);

  React.useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  const actionButtons = React.useMemo(() => [
    { icon: RotateCcw, label: 'Reset', action: resetCamera },
    { icon: ArrowDown, label: 'Top View', action: setTopView },
    { icon: Move3D, label: 'Perspective', action: setPerspectiveView },
    { icon: Box, label: 'Fit Yard', action: fitEntireYard },
  ], [resetCamera, setTopView, setPerspectiveView, fitEntireYard]);

  const presetEntries = Object.entries(CAMERA_PRESETS).filter(([key]) => key !== 'topDown') as [string, typeof CAMERA_PRESETS[keyof typeof CAMERA_PRESETS]][];

  return (
    <div className="absolute bottom-4 right-4 z-20 flex flex-col items-end gap-2">
      {/* Viewpoints popup */}
      <AnimatePresence>
        {showPresets && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="flex flex-col gap-1 p-1.5 rounded-xl bg-surface-elevated/80 backdrop-blur-xl border border-white/[0.06] shadow-floating"
          >
            {presetEntries.map(([key, preset]) => (
              <motion.button
                key={key}
                whileHover={{ x: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  goToPreset(key as keyof typeof CAMERA_PRESETS);
                  setShowPresets(false);
                }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-white hover:bg-white/[0.06] transition-colors whitespace-nowrap text-right"
              >
                <MapPin size={10} className="shrink-0" />
                {preset.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main controls */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="flex items-center gap-1 p-1 rounded-xl bg-surface-elevated/70 backdrop-blur-xl border border-white/[0.06] shadow-floating"
        role="toolbar"
        aria-label="Camera controls"
      >
        {/* Viewpoints toggle */}
        <motion.button
          whileHover={{ scale: 1.08, y: -1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowPresets(!showPresets)}
          title="Viewpoints"
          aria-label="Toggle viewpoints"
          className={cn(
            'flex items-center justify-center w-8 h-8 rounded-lg',
            'text-muted-foreground hover:text-white hover:bg-white/[0.06]',
            'transition-colors duration-200',
            showPresets && 'bg-white/[0.06] text-white'
          )}
        >
          <ChevronUp size={14} strokeWidth={2} className={cn('transition-transform', showPresets && 'rotate-180')} />
        </motion.button>

        <div className="w-px h-4 bg-white/[0.06]" />

        {actionButtons.map(({ icon: Icon, label, action }) => (
          <motion.button
            key={label}
            onClick={action}
            whileHover={{ scale: 1.08, y: -1 }}
            whileTap={{ scale: 0.95 }}
            title={label}
            aria-label={label}
            className={cn(
              'flex items-center justify-center w-8 h-8 rounded-lg',
              'text-muted-foreground hover:text-white hover:bg-white/[0.06]',
              'transition-colors duration-200'
            )}
          >
            <Icon size={14} strokeWidth={2} />
          </motion.button>
        ))}
        
        <motion.button
          onClick={toggleFullscreen}
          whileHover={{ scale: 1.08, y: -1 }}
          whileTap={{ scale: 0.95 }}
          title={isFullscreen ? 'Exit' : 'Fullscreen'}
          aria-label={isFullscreen ? 'Exit' : 'Fullscreen'}
          className={cn(
            'flex items-center justify-center w-8 h-8 rounded-lg',
            'text-muted-foreground hover:text-white hover:bg-white/[0.06]',
            'transition-colors duration-200'
          )}
        >
          {isFullscreen ? <Minimize2 size={14} strokeWidth={2} /> : <Maximize2 size={14} strokeWidth={2} />}
        </motion.button>
      </motion.div>
    </div>
  );
}
