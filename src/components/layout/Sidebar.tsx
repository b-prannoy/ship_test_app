'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Map,
  Container,
  Car,
  Package,
  BarChart3,
  FileText,
  Truck,
  Anchor,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react';

interface SidebarItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
}

const sidebarItems: SidebarItem[] = [
  { id: 'yard', label: 'Operations', icon: Map, badge: undefined },
  { id: 'containers', label: 'Containers', icon: Container, badge: 18 },
  { id: 'vehicles', label: 'RoRo', icon: Car, badge: 10 },
  { id: 'breakbulk', label: 'Break Bulk', icon: Package, badge: 6 },
  { id: 'vessels', label: 'Vessels', icon: Anchor },
  { id: 'transport', label: 'Transport', icon: Truck },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'documents', label: 'Documents', icon: FileText },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState('yard');

  // Auto-collapse on small screens
  useEffect(() => {
    const checkWidth = () => {
      if (window.innerWidth < 1024) {
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    };
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  return (
    <motion.aside
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      className={`relative flex flex-col h-full shrink-0 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] z-50 ${
        collapsed ? 'w-[56px]' : 'w-[200px]'
      }`}
      role="navigation"
      aria-label="Main Navigation"
    >
      {/* Brand */}
      <div className="flex items-center h-12 px-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary shrink-0">
          <Anchor size={16} strokeWidth={2.5} />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="ml-2.5 text-xs font-bold text-white tracking-widest overflow-hidden whitespace-nowrap"
            >
              PORTVIEW
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Collapse toggle */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        aria-expanded={!collapsed}
        className="absolute -right-2.5 top-14 z-10 flex items-center justify-center w-5 h-5 rounded-full bg-surface-elevated/90 backdrop-blur border border-white/[0.08] text-muted-foreground hover:text-white transition-colors shadow-raised"
      >
        {collapsed ? <ChevronRight size={10} /> : <ChevronLeft size={10} />}
      </motion.button>

      {/* Nav rail */}
      <nav className="flex-1 py-2 px-2 space-y-0.5 overflow-y-auto scrollbar-thin">
        {sidebarItems.map((item) => {
          const isActive = activeItem === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => setActiveItem(item.id)}
              whileHover={{ x: collapsed ? 0 : 2 }}
              title={collapsed ? item.label : undefined}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-all duration-200 group relative ${
                isActive
                  ? 'text-white'
                  : 'text-muted-foreground hover:text-white/80'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-lg bg-white/[0.06]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}

              <item.icon
                size={16}
                strokeWidth={isActive ? 2.5 : 1.75}
                className={`shrink-0 relative z-10 transition-colors ${
                  isActive ? 'text-white' : 'text-muted-foreground group-hover:text-white/70'
                }`}
              />

              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="text-xs font-medium whitespace-nowrap overflow-hidden relative z-10"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              {item.badge && !collapsed && (
                <span className="ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-white/[0.06] text-muted-foreground relative z-10">
                  {item.badge}
                </span>
              )}
            </motion.button>
          );
        })}
      </nav>
    </motion.aside>
  );
}
