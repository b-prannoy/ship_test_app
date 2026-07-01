'use client';

import React from 'react';
import { useTheme } from '@/hooks/useTheme';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { LoadingScreen } from '@/components/ui/LoadingScreen';

/**
 * Application-wide provider that initializes:
 * - Theme system
 * - Keyboard shortcuts
 * - Toast notifications
 * - Loading screen
 */
export function AppProvider({ children }: { children: React.ReactNode }) {
  useTheme();
  useKeyboardShortcuts();

  return (
    <>
      {children}
      <ToastContainer />
      <LoadingScreen />
    </>
  );
}
