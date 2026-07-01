'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SearchX, Bell, MousePointer, Filter, Package, type LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

export type EmptyStateVariant = 'no-results' | 'no-notifications' | 'no-selection' | 'no-filters' | 'no-cargo';

const variants: Record<EmptyStateVariant, { icon: LucideIcon; title: string; subtitle: string; color: string }> = {
  'no-results': {
    icon: SearchX,
    title: 'No results found',
    subtitle: 'Try adjusting your search terms or filters',
    color: 'text-blue-400/40',
  },
  'no-notifications': {
    icon: Bell,
    title: 'All caught up',
    subtitle: 'No new notifications at this time',
    color: 'text-muted-foreground/30',
  },
  'no-selection': {
    icon: MousePointer,
    title: 'Nothing selected',
    subtitle: 'Click an asset in the yard to inspect it',
    color: 'text-muted-foreground/30',
  },
  'no-filters': {
    icon: Filter,
    title: 'No matching assets',
    subtitle: 'Adjust your filters to see results',
    color: 'text-amber-400/40',
  },
  'no-cargo': {
    icon: Package,
    title: 'No cargo items',
    subtitle: 'This area is currently empty',
    color: 'text-muted-foreground/30',
  },
};

interface EmptyStateProps {
  variant: EmptyStateVariant;
  title?: string;
  subtitle?: string;
  className?: string;
}

export function EmptyState({ variant, title, subtitle, className }: EmptyStateProps) {
  const config = variants[variant];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        'flex flex-col items-center justify-center py-12 px-6 text-center select-none',
        className
      )}
      role="status"
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 15 }}
      >
        <Icon size={40} strokeWidth={1} className={config.color} />
      </motion.div>
      <p className="text-sm font-semibold text-muted-foreground mt-4">
        {title ?? config.title}
      </p>
      <p className="text-xs text-muted-foreground/60 mt-1 max-w-[200px]">
        {subtitle ?? config.subtitle}
      </p>
    </motion.div>
  );
}
