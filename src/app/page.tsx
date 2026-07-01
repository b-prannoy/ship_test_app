'use client';

import React from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Dashboard } from '@/components/Dashboard';
import { NotificationCenter } from '@/components/ui/NotificationCenter';
import { AppProvider } from '@/providers/AppProvider';

export default function Home() {
  return (
    <AppProvider>
      <div className="flex h-screen w-full overflow-hidden bg-background">
        <Sidebar />

        <main className="flex-1 relative flex flex-col min-w-0 overflow-hidden">
          <Dashboard />
          <NotificationCenter />
        </main>
      </div>
    </AppProvider>
  );
}
