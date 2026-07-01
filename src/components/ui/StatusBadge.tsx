'use client';

import React from 'react';
import { cn } from '@/utils/cn';

interface StatusBadgeProps {
  label: string;
  color: string;
  size?: 'sm' | 'md';
  pulse?: boolean;
}

export function StatusBadge({ label, color, size = 'sm', pulse = false }: StatusBadgeProps) {
  const sizeClasses = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1';

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-surface border shadow-sm font-semibold uppercase tracking-wider",
        sizeClasses
      )}
      style={{
        color,
        borderColor: `${color}40`,
      }}
    >
      <span
        className={cn("w-1.5 h-1.5 rounded-full shadow-sm", pulse && "animate-pulse")}
        style={{ 
          backgroundColor: color,
          boxShadow: `0 0 8px ${color}80` // Premium tiny glow
        }}
      />
      {label}
    </span>
  );
}
