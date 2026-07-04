'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  Search,
  ChevronDown,
  RefreshCw,
  Sun,
  Moon,
  Monitor,
  MapPin,
  Clock,
  Settings,
} from 'lucide-react';
import { useUiStore, useNotificationStore } from '@/store';
import { useSettingsStore } from '@/store/settingsStore';
import { useSocket } from '@/hooks/useSocket';
import { TERMINAL_NAME } from '@/constants';

export function TopNav() {
  const { setSearchPaletteOpen, setSettingsPanelOpen } = useUiStore();
  const { togglePanel: toggleNotificationPanel, unreadCount } = useNotificationStore();
  const { theme, setTheme } = useSettingsStore();
  const { isConnected } = useSocket();
  const [currentTime, setCurrentTime] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const update = () => setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const cycleTheme = () => {
    const next = theme === 'dark' ? 'light' : theme === 'light' ? 'night' : 'dark';
    setTheme(next);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1200);
  };

  const ThemeIcon = theme === 'light' ? Sun : theme === 'night' ? Monitor : Moon;

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="absolute top-3 left-3 right-3 z-40 flex items-center justify-between gap-4 px-4 py-2 rounded-xl bg-surface-elevated/60 backdrop-blur-2xl border border-white/[0.06] shadow-floating"
      role="banner"
    >
      {/* Left — Terminal identity */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/[0.03] border border-white/[0.04]">
          <MapPin size={11} className="text-primary shrink-0" />
          <span className="text-[10px] font-semibold text-foreground truncate max-w-[180px] lg:max-w-none">
            {TERMINAL_NAME}
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/[0.03] border border-white/[0.04]">
          {isConnected ? (
            <>
              <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></span>
              <span className="text-[10px] font-semibold text-green-500">Connected</span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></span>
              <span className="text-[10px] font-semibold text-red-500">Disconnected</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Clock size={11} className="shrink-0" />
          <span className="text-[10px] font-mono font-medium tabular-nums">{currentTime}</span>
        </div>
      </div>

      {/* Center — Search */}
      <div 
        className="hidden md:flex items-center gap-2 bg-background/50 border border-white/[0.04] rounded-lg px-3 py-1.5 w-72 lg:w-96 hover:border-white/[0.1] transition-colors group cursor-text"
        onClick={() => setSearchPaletteOpen(true)}
        role="button"
        tabIndex={0}
        aria-label="Open command palette"
        onKeyDown={(e) => { if (e.key === 'Enter') setSearchPaletteOpen(true); }}
      >
        <Search size={13} className="text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
        <span className="flex-1 text-xs text-muted-foreground group-hover:text-foreground/70 transition-colors text-left">
          Search assets, commands...
        </span>
        <kbd className="text-[9px] text-muted-foreground bg-surface px-1 py-0.5 rounded border border-white/[0.04] font-mono shrink-0">
          Ctrl+K
        </kbd>
      </div>

      {/* Right — Actions */}
      <div className="flex items-center gap-1 shrink-0">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRefresh}
          title="Refresh Data"
          aria-label="Refresh data"
          className="p-2 rounded-lg hover:bg-white/[0.06] text-muted-foreground hover:text-foreground transition-colors"
        >
          <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={cycleTheme}
          title={`Theme: ${theme === 'dark' ? 'Dark' : theme === 'light' ? 'Light' : 'Night'}`}
          aria-label="Cycle theme"
          className="p-2 rounded-lg hover:bg-white/[0.06] text-muted-foreground hover:text-foreground transition-colors"
        >
          <ThemeIcon size={14} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleNotificationPanel}
          aria-label={`Notifications${unreadCount() > 0 ? ` (${unreadCount()} unread)` : ''}`}
          className="relative p-2 rounded-lg hover:bg-white/[0.06] text-muted-foreground hover:text-foreground transition-colors"
        >
          <Bell size={14} />
          {unreadCount() > 0 && (
            <span className="absolute top-1 right-1 flex h-3 w-3 items-center justify-center rounded-full bg-danger text-[7px] font-bold text-white shadow-[0_0_8px_rgba(239,68,68,0.5)]">
              {unreadCount() > 9 ? '9+' : unreadCount()}
            </span>
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSettingsPanelOpen(true)}
          title="Settings"
          aria-label="Open settings"
          className="p-2 rounded-lg hover:bg-white/[0.06] text-muted-foreground hover:text-foreground transition-colors"
        >
          <Settings size={14} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-1.5 pl-1.5 pr-1 py-1 rounded-lg hover:bg-white/[0.06] transition-colors ml-0.5"
          aria-label="User menu"
        >
          <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center text-[9px] font-bold text-primary-foreground">
            OP
          </div>
          <ChevronDown size={11} className="text-muted-foreground hidden sm:block" />
        </motion.button>
      </div>
    </motion.header>
  );
}
