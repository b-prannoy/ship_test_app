import { useEffect, useState } from 'react';
import { socketService } from '../services/socket';
import { useContainerStore, useVehicleStore, useBreakBulkStore } from '../store';

export function useSocket() {
  const [isConnected, setIsConnected] = useState(false);

  const updateContainerLocally = useContainerStore(s => s.updateContainerLocally);
  const updateVehicleLocally = useVehicleStore(s => s.updateVehicleLocally);
  const updateItemLocally = useBreakBulkStore(s => s.updateItemLocally);
  // Optional: add other store select/update methods if needed

  useEffect(() => {
    const socket = socketService.connect();

    const onConnect = () => {
      console.log('Socket connected');
      setIsConnected(true);
    };

    const onDisconnect = () => {
      console.log('Socket disconnected');
      setIsConnected(false);
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onKafkaEvent = (event: any) => {
      console.log('Received Kafka event:', event);

      const { eventType, payload } = event;

      switch (eventType) {
        // Container Events
        case 'ContainerSelected':
          // Optionally auto-focus, or just keep state updated. For now, doing nothing to UI.
          break;
        case 'ContainerMoved':
          updateContainerLocally(payload.containerId, {
            area: payload.newZone
            // Assuming target area string maps simply, but backend didn't send row/col in event structure,
            // only previousZone and newZone as per Service definition. We will update area at least.
          });
          break;
        case 'ContainerStatusChanged':
          updateContainerLocally(payload.containerId, { status: payload.status });
          break;
          
        // Vehicle Events
        case 'VehicleAssigned':
          updateVehicleLocally(payload.vehicleId, { vessel: payload.location || payload.vessel, status: 'OPERATING' });
          break;
        case 'VehicleReleased':
          updateVehicleLocally(payload.vehicleId, { vessel: 'None', status: 'AVAILABLE' });
          break;
        case 'VehicleStatusChanged':
          updateVehicleLocally(payload.vehicleId, { status: payload.status });
          break;
          
        // Cargo Events
        case 'CargoArrived':
          // could add to store
          break;
        case 'CargoUpdated':
          updateItemLocally(payload.cargoId, { 
            // Update fields if they were provided
            ...(payload.storageArea && { zone: payload.storageArea }),
            ...(payload.weight && { weight: payload.weight }),
            ...(payload.description && { description: payload.description }),
            // For demo purposes, we can advance status since our UI button sends this event
            // In a real app, status would be explicitly passed in the event
            status: payload.status || 'loading' // Fallback
          });
          break;
        case 'CargoRemoved':
          // Could remove from store if needed
          break;
      }
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('kafka-event', onKafkaEvent);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('kafka-event', onKafkaEvent);
      // We don't disconnect the entire socketService on unmount to keep connection alive across re-renders
    };
  }, [updateContainerLocally, updateVehicleLocally, updateItemLocally]);

  return { isConnected };
}
