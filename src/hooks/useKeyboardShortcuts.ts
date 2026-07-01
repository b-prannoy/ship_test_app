'use client';

import { useEffect, useCallback } from 'react';
import { useUiStore, useCameraStore, useNotificationStore } from '@/store';
import { useSettingsStore } from '@/store/settingsStore';

/**
 * Global keyboard shortcuts handler.
 * Call once at the top level (AppProvider).
 */
export function useKeyboardShortcuts() {
  const closeAllPanels = useUiStore((s) => s.closeAllPanels);
  const setSearchPaletteOpen = useUiStore((s) => s.setSearchPaletteOpen);
  const setSettingsPanelOpen = useUiStore((s) => s.setSettingsPanelOpen);
  const resetCamera = useCameraStore((s) => s.resetCamera);
  const toggleNotificationPanel = useNotificationStore((s) => s.togglePanel);
  const toggleDemoMode = useSettingsStore((s) => s.toggleDemoMode);
  const toggleMiniMap = useSettingsStore((s) => s.toggleMiniMap);
  const selectedContainer = useUiStore((s) => s.selectedContainer);
  const selectedVehicle = useUiStore((s) => s.selectedVehicle);
  const selectedBreakBulk = useUiStore((s) => s.selectedBreakBulk);
  const focusOnArea = useCameraStore((s) => s.focusOnArea);
  const flyTo = useCameraStore((s) => s.flyTo);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Don't capture shortcuts when typing in inputs
    const target = e.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
      return;
    }

    // Ctrl+K is handled by SearchPalette itself
    
    switch (e.key.toLowerCase()) {
      case 'escape':
        closeAllPanels();
        break;
      case 'r':
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          resetCamera();
        }
        break;
      case 'n':
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          toggleNotificationPanel();
        }
        break;
      case 'm':
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          toggleMiniMap();
        }
        break;
      case 'd':
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          toggleDemoMode();
        }
        break;
      case ',':
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          setSettingsPanelOpen(true);
        }
        break;
      case 'f':
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          // Focus the currently selected object
          if (selectedContainer) {
            focusOnArea(selectedContainer.area);
          } else if (selectedVehicle) {
            focusOnArea('roro');
          } else if (selectedBreakBulk) {
            focusOnArea('breakbulk');
          }
        }
        break;
    }
  }, [
    closeAllPanels,
    resetCamera,
    toggleNotificationPanel,
    toggleMiniMap,
    toggleDemoMode,
    setSettingsPanelOpen,
    selectedContainer,
    selectedVehicle,
    selectedBreakBulk,
    focusOnArea,
  ]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
