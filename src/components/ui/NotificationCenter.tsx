'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCheck, Trash2, X, Container, Car, Package, Map, AlertCircle } from 'lucide-react';
import { useNotificationStore } from '@/store';
import { formatDateTime } from '@/utils';
import { cn } from '@/utils/cn';
import { NotificationType } from '@/types';
import { EmptyState } from './EmptyState';

export function NotificationCenter() {
  const { notifications, panelOpen, setPanelOpen, markAsRead, markAllRead, clearAll } = useNotificationStore();

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case 'container': return <Container size={14} className="text-blue-500" />;
      case 'vehicle': return <Car size={14} className="text-green-500" />;
      case 'cargo': return <Package size={14} className="text-amber-500" />;
      case 'area': return <Map size={14} className="text-purple-500" />;
      case 'system': return <AlertCircle size={14} className="text-red-500" />;
    }
  };

  return (
    <AnimatePresence>
      {panelOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="absolute top-16 right-4 w-80 max-h-[calc(100vh-100px)] bg-surface/95 backdrop-blur-2xl border border-white/[0.08] shadow-[0_0_40px_rgba(0,0,0,0.5)] rounded-2xl flex flex-col z-50 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.04]">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10">
                <Bell size={14} className="text-primary" />
              </div>
              <h3 className="text-sm font-bold text-white">Notifications</h3>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={markAllRead}
                title="Mark all as read"
                className="p-1.5 rounded-lg text-muted-foreground hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                <CheckCheck size={14} />
              </button>
              <button
                onClick={clearAll}
                title="Clear all"
                className="p-1.5 rounded-lg text-muted-foreground hover:bg-white/[0.06] hover:text-danger transition-colors"
              >
                <Trash2 size={14} />
              </button>
              <button
                onClick={() => setPanelOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:bg-white/[0.06] hover:text-white transition-colors ml-1"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {notifications.length === 0 ? (
              <EmptyState variant="no-notifications" />
            ) : (
              <div className="flex flex-col">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    onClick={() => markAsRead(notification.id)}
                    className={cn(
                      'relative p-4 border-b border-white/[0.02] hover:bg-white/[0.02] cursor-pointer transition-colors',
                      !notification.read && 'bg-white/[0.01]'
                    )}
                  >
                    {!notification.read && (
                      <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
                    )}
                    <div className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-background/50 border border-white/[0.04] shrink-0 mt-0.5">
                        {getIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0 pr-4">
                        <p className={cn('text-sm font-semibold truncate', notification.read ? 'text-white/70' : 'text-white')}>
                          {notification.title}
                        </p>
                        <p className={cn('text-xs mt-0.5', notification.read ? 'text-muted-foreground/70' : 'text-muted-foreground')}>
                          {notification.message}
                        </p>
                        <p className="text-[9px] font-mono text-muted-foreground/50 mt-1.5 uppercase tracking-wider">
                          {formatDateTime(notification.timestamp)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
