'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface KpiChipProps {
  label: string;
  value: number;
  icon: LucideIcon;
  color?: string;
  delay?: number;
  className?: string;
  /** Draggable-ready: position can be overridden by parent orchestrator */
  draggableId?: string;
}

function useAnimatedNumber(targetValue: number, delayMs: number) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    const duration = 800;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(targetValue * ease));
      if (progress < 1) animationFrame = requestAnimationFrame(animate);
      else setValue(targetValue);
    };

    const timeout = setTimeout(() => {
      animationFrame = requestAnimationFrame(animate);
    }, delayMs);

    return () => {
      clearTimeout(timeout);
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [targetValue, delayMs]);

  return value;
}

export function KpiChip({
  label,
  value,
  icon: Icon,
  color = '#3b82f6',
  delay = 0,
  className,
  draggableId,
}: KpiChipProps) {
  const displayValue = useAnimatedNumber(value, delay * 1000);

  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ scale: 1.03, y: -1 }}
      data-draggable={draggableId ? 'true' : undefined}
      data-draggable-id={draggableId}
      className={cn(
        'flex items-center gap-2 px-3 py-1.5 rounded-full',
        'bg-surface-elevated/70 backdrop-blur-xl border border-white/[0.06]',
        'shadow-floating cursor-default select-none',
        'transition-shadow duration-300 hover:shadow-modal',
        className
      )}
    >
      <div
        className="flex items-center justify-center w-5 h-5 rounded-full shrink-0"
        style={{ backgroundColor: `${color}18` }}
      >
        <Icon size={11} strokeWidth={2.5} style={{ color }} />
      </div>
      <span className="text-sm font-bold text-white tabular-nums">{displayValue}</span>
      <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">
        {label}
      </span>
    </motion.div>
  );
}
