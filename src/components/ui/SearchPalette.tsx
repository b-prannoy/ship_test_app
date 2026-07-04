'use client';

import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, X, Container, Car, Package, Map, ArrowRight,
  RotateCcw, Palette, Play, Bell, Settings, Download,
  Eye, Layers, FileText,
} from 'lucide-react';
import { useUiStore, useCameraStore, useContainerStore, useVehicleStore, useBreakBulkStore, useNotificationStore } from '@/store';
import { useSettingsStore } from '@/store/settingsStore';
import { useSearch } from '@/hooks/useSearch';
import { useToast } from '@/hooks/useToast';
import { exportService } from '@/services/exportService';
import { containerApi } from '@/services/api';
import { SearchResult } from '@/types';
import { cn } from '@/utils/cn';
import { EmptyState } from './EmptyState';

interface CommandItem {
  id: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  shortcut?: string;
  action: () => void;
  category: 'navigation' | 'actions' | 'export';
}

export function SearchPalette() {
  const {
    searchPaletteOpen,
    setSearchPaletteOpen,
    selectContainer,
    selectVehicle,
    selectBreakBulk,
    selectArea,
    setSettingsPanelOpen,
  } = useUiStore();
  const { focusOnArea, resetCamera } = useCameraStore();
  const toggleNotificationPanel = useNotificationStore((s) => s.togglePanel);
  const toggleDemoMode = useSettingsStore((s) => s.toggleDemoMode);
  const setTheme = useSettingsStore((s) => s.setTheme);
  const theme = useSettingsStore((s) => s.theme);
  const toast = useToast();
  
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const searchResults = useSearch(query);

  // Build command list
  const commands: CommandItem[] = useMemo(() => [
    // Navigation
    { id: 'cmd-overview', label: 'Go to Overview', sublabel: 'Reset to default view', icon: <Eye size={14} className="text-purple-400" />, shortcut: 'R', action: () => { resetCamera(); }, category: 'navigation' },
    { id: 'cmd-storage', label: 'Go to Storage Area', sublabel: 'Container blocks A1–B2', icon: <Layers size={14} className="text-blue-400" />, action: () => { focusOnArea('storage'); }, category: 'navigation' },
    { id: 'cmd-roro', label: 'Go to RoRo', sublabel: 'Vehicle parking area', icon: <Car size={14} className="text-green-400" />, action: () => { focusOnArea('roro'); }, category: 'navigation' },
    { id: 'cmd-breakbulk', label: 'Go to Break Bulk', sublabel: 'Cargo staging area', icon: <Package size={14} className="text-amber-400" />, action: () => { focusOnArea('breakbulk'); }, category: 'navigation' },
    // Actions
    { id: 'cmd-reset-camera', label: 'Reset Camera', sublabel: 'Return to default viewpoint', icon: <RotateCcw size={14} className="text-gray-400" />, shortcut: 'R', action: () => resetCamera(), category: 'actions' },
    { id: 'cmd-toggle-theme', label: 'Toggle Theme', sublabel: `Current: ${theme === 'dark' ? 'Dark Operations' : theme === 'light' ? 'Light Enterprise' : 'Night Shift'}`, icon: <Palette size={14} className="text-indigo-400" />, action: () => { const next = theme === 'dark' ? 'light' : theme === 'light' ? 'night' : 'dark'; setTheme(next); }, category: 'actions' },
    { id: 'cmd-demo-mode', label: 'Toggle Demo Mode', sublabel: 'Simulate yard operations', icon: <Play size={14} className="text-emerald-400" />, shortcut: 'D', action: () => toggleDemoMode(), category: 'actions' },
    { id: 'cmd-notifications', label: 'Open Notifications', sublabel: 'View recent alerts', icon: <Bell size={14} className="text-amber-400" />, shortcut: 'N', action: () => toggleNotificationPanel(), category: 'actions' },
    { id: 'cmd-settings', label: 'Open Settings', sublabel: 'Preferences & configuration', icon: <Settings size={14} className="text-gray-400" />, shortcut: ',', action: () => setSettingsPanelOpen(true), category: 'actions' },
    // Export
    { id: 'cmd-export-yard', label: 'Export Yard Snapshot', sublabel: 'Download JSON snapshot', icon: <Download size={14} className="text-blue-400" />, action: () => { const r = exportService.exportYardSnapshot(); toast.success('Export Complete', r.filename); }, category: 'export' },
    { id: 'cmd-export-containers', label: 'Export Container List', sublabel: 'Download CSV report', icon: <FileText size={14} className="text-blue-400" />, action: () => { const r = exportService.exportContainerList(); toast.success('Export Complete', r.filename); }, category: 'export' },
    { id: 'cmd-export-vehicles', label: 'Export Vehicle Report', sublabel: 'Download CSV report', icon: <FileText size={14} className="text-green-400" />, action: () => { const r = exportService.exportVehicleReport(); toast.success('Export Complete', r.filename); }, category: 'export' },
    { id: 'cmd-export-cargo', label: 'Export Cargo Report', sublabel: 'Download CSV report', icon: <FileText size={14} className="text-amber-400" />, action: () => { const r = exportService.exportCargoReport(); toast.success('Export Complete', r.filename); }, category: 'export' },
  ], [theme, resetCamera, focusOnArea, toggleDemoMode, toggleNotificationPanel, setSettingsPanelOpen, setTheme, toast]);

  // Filter commands based on query
  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter(
      (cmd) => cmd.label.toLowerCase().includes(q) || cmd.sublabel.toLowerCase().includes(q)
    );
  }, [commands, query]);

  // Combined items: search results first, then commands
  const hasSearchResults = searchResults.length > 0 && query.trim().length > 0;
  const hasCommands = filteredCommands.length > 0;
  const totalItems = (hasSearchResults ? searchResults.length : 0) + filteredCommands.length;

  // Handle Cmd+K / Ctrl+K
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchPaletteOpen(!searchPaletteOpen);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [searchPaletteOpen, setSearchPaletteOpen]);

  const handleSelectResult = useCallback((result: SearchResult) => {
    setSearchPaletteOpen(false);

    if (result.type === 'container') {
      const c = useContainerStore.getState().containers.find((x) => x.id === result.id);
      if (c) {
        selectContainer(c);
        focusOnArea(c.area);
        containerApi.select(c.id).catch(console.error);
      }
    } else if (result.type === 'vehicle') {
      const v = useVehicleStore.getState().vehicles.find((x) => x.id === result.id);
      if (v) {
        selectVehicle(v);
        focusOnArea('roro');
      }
    } else if (result.type === 'breakbulk') {
      const b = useBreakBulkStore.getState().items.find((x) => x.id === result.id);
      if (b) {
        selectBreakBulk(b);
        focusOnArea('breakbulk');
      }
    } else if (result.type === 'area') {
      const areaInfo = {
        id: result.id,
        name: result.label,
        type: result.id === 'roro' ? 'roro' as const : result.id === 'breakbulk' ? 'breakbulk' as const : 'storage' as const,
        occupancy: 45,
        capacity: 1000,
        activeAssets: 120,
        color: result.id === 'roro' ? '#22c55e' : result.id === 'breakbulk' ? '#f59e0b' : '#3b82f6',
      };
      selectArea(areaInfo);
      focusOnArea(result.id);
    }
  }, [selectContainer, selectVehicle, selectBreakBulk, selectArea, focusOnArea, setSearchPaletteOpen]);

  const handleSelectByIndex = useCallback((index: number) => {
    if (hasSearchResults && index < searchResults.length) {
      handleSelectResult(searchResults[index]);
    } else {
      const cmdIndex = hasSearchResults ? index - searchResults.length : index;
      if (cmdIndex >= 0 && cmdIndex < filteredCommands.length) {
        setSearchPaletteOpen(false);
        filteredCommands[cmdIndex].action();
      }
    }
  }, [hasSearchResults, searchResults, filteredCommands, handleSelectResult, setSearchPaletteOpen]);

  // Handle Esc, arrow keys, enter
  useEffect(() => {
    if (!searchPaletteOpen) {
      setTimeout(() => {
        setQuery('');
        setSelectedIndex(0);
      }, 0);
      return;
    }
    inputRef.current?.focus();

    const down = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchPaletteOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(totalItems, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + totalItems) % Math.max(totalItems, 1));
      } else if (e.key === 'Enter' && totalItems > 0) {
        e.preventDefault();
        handleSelectByIndex(selectedIndex);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [searchPaletteOpen, setSearchPaletteOpen, totalItems, selectedIndex, handleSelectByIndex]);

  useEffect(() => {
    setTimeout(() => {
      setSelectedIndex(0);
    }, 0);
  }, [query]);

  const getIcon = (type: SearchResult['type']) => {
    switch (type) {
      case 'container': return <Container size={14} className="text-blue-500" />;
      case 'vehicle': return <Car size={14} className="text-green-500" />;
      case 'breakbulk': return <Package size={14} className="text-amber-500" />;
      case 'area': return <Map size={14} className="text-purple-500" />;
    }
  };

  let globalIndex = 0;

  return (
    <AnimatePresence>
      {searchPaletteOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchPaletteOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-xl bg-surface/95 backdrop-blur-2xl border border-white/[0.08] shadow-[0_0_100px_rgba(0,0,0,0.8)] rounded-2xl overflow-hidden flex flex-col max-h-[60vh]"
            role="dialog"
            aria-label="Command Palette"
          >
            {/* Search Input */}
            <div className="flex items-center px-4 py-4 border-b border-white/[0.04] gap-3">
              <Search size={18} className="text-muted-foreground shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search assets or type a command..."
                className="flex-1 bg-transparent text-base text-foreground placeholder-muted-foreground outline-none"
                aria-label="Search or command"
              />
              <button
                onClick={() => setSearchPaletteOpen(false)}
                className="p-1 rounded-md text-muted-foreground hover:bg-white/[0.06] hover:text-foreground transition-colors"
                aria-label="Close command palette"
              >
                <X size={16} />
              </button>
            </div>

            {/* Results */}
            <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
              {totalItems === 0 && query.trim().length > 0 ? (
                <EmptyState variant="no-results" subtitle={`No results found for "${query}"`} />
              ) : (
                <div className="flex flex-col gap-0.5">
                  {/* Search Results Section */}
                  {hasSearchResults && (
                    <>
                      <div className="px-3 py-1.5">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
                          Assets
                        </span>
                      </div>
                      {searchResults.map((result) => {
                        const idx = globalIndex++;
                        const isSelected = idx === selectedIndex;
                        return (
                          <button
                            key={result.id}
                            onMouseEnter={() => setSelectedIndex(idx)}
                            onClick={() => handleSelectResult(result)}
                            className={cn(
                              'flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left transition-colors',
                              isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.02]'
                            )}
                          >
                            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-background/50 border border-white/[0.04] shrink-0">
                              {getIcon(result.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-foreground truncate">
                                  {result.label}
                                </span>
                                {result.area && (
                                  <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-white/[0.04] text-muted-foreground border border-white/[0.04]">
                                    {result.area}
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-muted-foreground mt-0.5 block truncate">
                                {result.sublabel}
                              </span>
                            </div>
                            {isSelected && (
                              <div className="text-foreground opacity-50 px-2">
                                <ArrowRight size={14} />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </>
                  )}

                  {/* Commands Section */}
                  {hasCommands && (
                    <>
                      {/* Navigation */}
                      {filteredCommands.filter((c) => c.category === 'navigation').length > 0 && (
                        <div className="px-3 py-1.5 mt-1">
                          <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
                            Navigation
                          </span>
                        </div>
                      )}
                      {filteredCommands.filter((c) => c.category === 'navigation').map((cmd) => {
                        const idx = globalIndex++;
                        const isSelected = idx === selectedIndex;
                        return (
                          <CommandRow key={cmd.id} cmd={cmd} isSelected={isSelected} onSelect={() => { setSearchPaletteOpen(false); cmd.action(); }} onHover={() => setSelectedIndex(idx)} />
                        );
                      })}

                      {/* Actions */}
                      {filteredCommands.filter((c) => c.category === 'actions').length > 0 && (
                        <div className="px-3 py-1.5 mt-1">
                          <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
                            Actions
                          </span>
                        </div>
                      )}
                      {filteredCommands.filter((c) => c.category === 'actions').map((cmd) => {
                        const idx = globalIndex++;
                        const isSelected = idx === selectedIndex;
                        return (
                          <CommandRow key={cmd.id} cmd={cmd} isSelected={isSelected} onSelect={() => { setSearchPaletteOpen(false); cmd.action(); }} onHover={() => setSelectedIndex(idx)} />
                        );
                      })}

                      {/* Export */}
                      {filteredCommands.filter((c) => c.category === 'export').length > 0 && (
                        <div className="px-3 py-1.5 mt-1">
                          <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
                            Export
                          </span>
                        </div>
                      )}
                      {filteredCommands.filter((c) => c.category === 'export').map((cmd) => {
                        const idx = globalIndex++;
                        const isSelected = idx === selectedIndex;
                        return (
                          <CommandRow key={cmd.id} cmd={cmd} isSelected={isSelected} onSelect={() => { setSearchPaletteOpen(false); cmd.action(); }} onHover={() => setSelectedIndex(idx)} />
                        );
                      })}
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-white/[0.04] bg-background/30 text-[10px] text-muted-foreground">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1"><kbd className="bg-white/5 border border-white/10 px-1 rounded">↑</kbd> <kbd className="bg-white/5 border border-white/10 px-1 rounded">↓</kbd> navigate</span>
                <span className="flex items-center gap-1"><kbd className="bg-white/5 border border-white/10 px-1 rounded">Enter</kbd> select</span>
              </div>
              <span className="flex items-center gap-1"><kbd className="bg-white/5 border border-white/10 px-1 rounded">Esc</kbd> close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function CommandRow({ cmd, isSelected, onSelect, onHover }: {
  cmd: CommandItem;
  isSelected: boolean;
  onSelect: () => void;
  onHover: () => void;
}) {
  return (
    <button
      onMouseEnter={onHover}
      onClick={onSelect}
      className={cn(
        'flex items-center gap-3 px-3 py-2 rounded-xl w-full text-left transition-colors',
        isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.02]'
      )}
    >
      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-background/50 border border-white/[0.04] shrink-0">
        {cmd.icon}
      </div>
      <div className="flex-1 min-w-0">
        <span className="text-sm font-medium text-foreground">{cmd.label}</span>
        <span className="text-[10px] text-muted-foreground block mt-0.5">{cmd.sublabel}</span>
      </div>
      {cmd.shortcut && (
        <kbd className="text-[9px] font-mono text-muted-foreground bg-white/[0.04] border border-white/[0.06] px-1.5 py-0.5 rounded shrink-0">
          {cmd.shortcut}
        </kbd>
      )}
      {isSelected && !cmd.shortcut && (
        <div className="text-foreground opacity-50 px-2 shrink-0">
          <ArrowRight size={14} />
        </div>
      )}
    </button>
  );
}
