import { Notification } from '@/types';
import { useNotificationStore } from '@/store';

/**
 * Mock Notification Service
 * In a real environment, this would communicate with a WebSocket or REST API
 * to receive and manage notifications.
 */
export const notificationService = {
  /**
   * Fetch all notifications from the backend.
   */
  async getNotifications(): Promise<Notification[]> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));
    return useNotificationStore.getState().notifications;
  },

  /**
   * Mark a specific notification as read on the backend.
   */
  async markAsRead(id: string): Promise<boolean> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    useNotificationStore.getState().markAsRead(id);
    return true;
  },

  /**
   * Mark all notifications as read on the backend.
   */
  async markAllRead(): Promise<boolean> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    useNotificationStore.getState().markAllRead();
    return true;
  },

  /**
   * Delete all notifications from the backend.
   */
  async clearAll(): Promise<boolean> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    useNotificationStore.getState().clearAll();
    return true;
  }
};
