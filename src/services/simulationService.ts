// ============================================================
// Simulation Service — Generates realistic yard status changes
// ============================================================

import { Container, Vehicle, BreakBulkItem, ContainerStatus, VehicleStatus, BreakBulkStatus } from '@/types';

const containerStatuses: ContainerStatus[] = ['EMPTY', 'OCCUPIED', 'RESERVED', 'MAINTENANCE'];
const vehicleStatuses: VehicleStatus[] = ['AVAILABLE', 'OPERATING', 'OFFLINE'];
const breakBulkStatuses: BreakBulkStatus[] = ['stored', 'loading', 'unloading', 'in-transit', 'cleared'];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export interface SimulationEvent {
  type: 'container' | 'vehicle' | 'cargo';
  title: string;
  message: string;
}

export const simulationService = {
  /**
   * Simulate a random container status change.
   * Returns a new containers array and the event description.
   */
  simulateContainerUpdate(containers: Container[]): { containers: Container[]; event: SimulationEvent } | null {
    if (containers.length === 0) return null;
    const idx = Math.floor(Math.random() * containers.length);
    const container = containers[idx];
    const oldStatus = container.status;
    let newStatus = randomFrom(containerStatuses);
    // Ensure status actually changes
    while (newStatus === oldStatus) {
      newStatus = randomFrom(containerStatuses);
    }

    const updated = [...containers];
    updated[idx] = {
      ...container,
      status: newStatus,
      lastUpdated: new Date().toISOString(),
    };

    const statusLabels: Record<ContainerStatus, string> = {
      EMPTY: 'Empty',
      OCCUPIED: 'Occupied',
      RESERVED: 'Reserved',
      MAINTENANCE: 'Maintenance',
    };

    return {
      containers: updated,
      event: {
        type: 'container',
        title: `Container ${container.id}`,
        message: `Status changed from ${statusLabels[oldStatus]} → ${statusLabels[newStatus]}`,
      },
    };
  },

  /**
   * Simulate a random vehicle status change.
   */
  simulateVehicleUpdate(vehicles: Vehicle[]): { vehicles: Vehicle[]; event: SimulationEvent } | null {
    if (vehicles.length === 0) return null;
    const idx = Math.floor(Math.random() * vehicles.length);
    const vehicle = vehicles[idx];
    const oldStatus = vehicle.status;
    let newStatus = randomFrom(vehicleStatuses);
    while (newStatus === oldStatus) {
      newStatus = randomFrom(vehicleStatuses);
    }

    const updated = [...vehicles];
    updated[idx] = { ...vehicle, status: newStatus };

    const statusLabels: Record<VehicleStatus, string> = {
      AVAILABLE: 'Available',
      OPERATING: 'Operating',
      OFFLINE: 'Offline',
    };

    return {
      vehicles: updated,
      event: {
        type: 'vehicle',
        title: `Vehicle ${vehicle.id}`,
        message: `${vehicle.make} ${vehicle.model} is now ${statusLabels[newStatus]}`,
      },
    };
  },

  /**
   * Simulate a random break bulk quantity/status change.
   */
  simulateBreakBulkUpdate(items: BreakBulkItem[]): { items: BreakBulkItem[]; event: SimulationEvent } | null {
    if (items.length === 0) return null;
    const idx = Math.floor(Math.random() * items.length);
    const item = items[idx];
    const oldStatus = item.status;
    let newStatus = randomFrom(breakBulkStatuses);
    while (newStatus === oldStatus) {
      newStatus = randomFrom(breakBulkStatuses);
    }

    // Randomly adjust pieces +/- a small amount
    const pieceDelta = Math.floor(Math.random() * 5) - 2;
    const newPieces = Math.max(1, item.pieces + pieceDelta);

    const updated = [...items];
    updated[idx] = { ...item, status: newStatus, pieces: newPieces };

    return {
      items: updated,
      event: {
        type: 'cargo',
        title: `Cargo ${item.id}`,
        message: `${item.description} — status changed to ${newStatus.replace('-', ' ')}`,
      },
    };
  },
};
