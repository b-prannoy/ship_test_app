'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useContainerStore, useVehicleStore, useBreakBulkStore, useNotificationStore } from '@/store';
import { useSettingsStore } from '@/store/settingsStore';
import { simulationService } from '@/services/simulationService';
import { SIMULATION } from '@/constants';

/**
 * Runs a live simulation loop that periodically updates
 * container/vehicle/cargo statuses and pushes notifications.
 *
 * When Demo Mode is active: faster interval, more varied events.
 * When Demo Mode is paused: simulation pauses.
 * When Demo Mode is off: runs at normal pace for organic feel.
 */
export function useSimulation() {
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const tickRef = useRef(0);
  
  const demoMode = useSettingsStore((s) => s.demoMode);
  const demoPaused = useSettingsStore((s) => s.demoPaused);
  const notificationPrefs = useSettingsStore((s) => s.notificationPreferences);

  const runTick = useCallback(() => {
    tickRef.current++;
    const tick = tickRef.current;

    // Rotate through update types
    const updateType = tick % 4;

    if (updateType === 0 || updateType === 3) {
      // Container update (slightly more frequent)
      const containers = useContainerStore.getState().containers;
      const result = simulationService.simulateContainerUpdate(containers);
      if (result) {
        useContainerStore.getState().setContainers(result.containers);
        if (notificationPrefs.container) {
          useNotificationStore.getState().addNotification({
            type: 'container',
            title: result.event.title,
            message: result.event.message,
          });
        }
      }
    } else if (updateType === 1) {
      // Vehicle update
      const vehicles = useVehicleStore.getState().vehicles;
      const result = simulationService.simulateVehicleUpdate(vehicles);
      if (result) {
        useVehicleStore.getState().setVehicles(result.vehicles);
        if (notificationPrefs.vehicle) {
          useNotificationStore.getState().addNotification({
            type: 'vehicle',
            title: result.event.title,
            message: result.event.message,
          });
        }
      }
    } else {
      // Break bulk update
      const items = useBreakBulkStore.getState().items;
      const result = simulationService.simulateBreakBulkUpdate(items);
      if (result) {
        useBreakBulkStore.getState().setItems(result.items);
        if (notificationPrefs.cargo) {
          useNotificationStore.getState().addNotification({
            type: 'cargo',
            title: result.event.title,
            message: result.event.message,
          });
        }
      }
    }
  }, [notificationPrefs]);

  useEffect(() => {
    // If paused, don't run
    if (demoPaused && demoMode) {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
      return;
    }

    const interval = demoMode ? SIMULATION.demoInterval : SIMULATION.normalInterval;
    const jitter = Math.random() * SIMULATION.jitterRange * 2 - SIMULATION.jitterRange;

    const start = () => {
      timerRef.current = setInterval(runTick, interval + jitter);
    };

    // Delay first tick
    const initialDelay = setTimeout(() => {
      start();
    }, demoMode ? 500 : SIMULATION.initialDelay);

    return () => {
      clearTimeout(initialDelay);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [demoMode, demoPaused, runTick]);
}
