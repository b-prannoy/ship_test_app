'use client';

import React, { useRef, useState } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { useVehicleStore, useUiStore, useCameraStore } from '@/store';
import { useFilteredAssets } from '@/hooks/useFilteredAssets';
import { vehicleService } from '@/services/vehicleService';
import { Vehicle } from '@/types';
import { AnimatedVehicle } from './AnimatedVehicle';

interface VehicleSlotProps {
  position: [number, number, number];
  vehicle?: Vehicle;
  isFilteredOut?: boolean;
}

/**
 * A single vehicle parking slot with optional vehicle.
 */
function VehicleSlot({ position, vehicle, isFilteredOut }: VehicleSlotProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const selectVehicle = useUiStore(s => s.selectVehicle);
  const selectedVehicle = useUiStore(s => s.selectedVehicle);
  
  const occupied = !!vehicle;
  const isSelected = occupied && selectedVehicle?.id === vehicle.id;
  const color = occupied ? vehicleService.getStatusColor(vehicle.status) : '#1a1d23';
  const { flyTo } = useCameraStore();
  const worldPos = useRef(new THREE.Vector3());

  useFrame(({ clock }) => {
    if (meshRef.current && occupied) {
      meshRef.current.scale.y = THREE.MathUtils.lerp(
        meshRef.current.scale.y,
        hovered || isSelected ? 1.1 : 1,
        0.15
      );
    }
    
    // Pulse effect for OPERATING vehicles
    if (materialRef.current && occupied && vehicle?.status === 'OPERATING') {
      const time = clock.getElapsedTime();
      const pulseIntensity = (Math.sin(time * 3) + 1) * 0.2 + 0.1;
      materialRef.current.emissiveIntensity = hovered || isSelected ? 0.6 : pulseIntensity;
    } else if (materialRef.current && occupied) {
      materialRef.current.emissiveIntensity = hovered || isSelected ? 0.6 : 0.05;
    }
  });

  return (
    <group position={position}>
      {/* Parking slot outline */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <planeGeometry args={[2.2, 4.0]} />
        <meshStandardMaterial
          color={occupied ? '#1a1d23' : '#141620'}
          roughness={0.9}
        />
      </mesh>

      {/* Slot line markers */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.1, 0.04, 0]}>
        <planeGeometry args={[0.06, 4.0]} />
        <meshStandardMaterial color="#4b5563" emissive="#4b5563" emissiveIntensity={0.2} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.1, 0.04, 0]}>
        <planeGeometry args={[0.06, 4.0]} />
        <meshStandardMaterial color="#4b5563" emissive="#4b5563" emissiveIntensity={0.2} />
      </mesh>

      {/* Vehicle body — simplified box representation */}
      {occupied && (
        <mesh
          ref={meshRef}
          position={[0, 0.5, 0]}
          castShadow
          onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
          onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}
          onClick={(e) => {
            e.stopPropagation();
            if (vehicle) {
              selectVehicle(vehicle);
              meshRef.current?.getWorldPosition(worldPos.current);
              flyTo(
                [worldPos.current.x + 8, worldPos.current.y + 10, worldPos.current.z + 12],
                [worldPos.current.x, worldPos.current.y, worldPos.current.z]
              );
            }
          }}
        >
          <boxGeometry args={[1.8, 0.8, 3.5]} />
          <meshStandardMaterial
            ref={materialRef}
            color={color}
            roughness={0.4}
            metalness={0.6}
            emissive={color}
            emissiveIntensity={hovered || isSelected ? 0.6 : 0.05}
            transparent={isFilteredOut}
            opacity={isFilteredOut ? 0.15 : 1}
          />
        </mesh>
      )}

      {/* Vehicle roof / cabin */}
      {occupied && (
        <mesh position={[0, 1.0, -0.3]} castShadow>
          <boxGeometry args={[1.6, 0.5, 1.8]} />
          <meshStandardMaterial
            color={color}
            roughness={0.3}
            metalness={0.7}
            transparent
            opacity={0.85}
          />
        </mesh>
      )}
    </group>
  );
}

/**
 * RoRo (Roll-on/Roll-off) area with vehicle parking grid.
 */
export const RoRoArea = React.memo(function RoRoArea() {
  const allVehicles = useVehicleStore(s => s.vehicles);
  const { filteredVehicleIds, hasActiveFilters } = useFilteredAssets();
  const { focusOnArea } = useCameraStore();
  const { selectArea } = useUiStore();
  
  const handleAreaClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    focusOnArea('roro');
    selectArea({
      id: 'roro',
      name: 'RoRo Area',
      type: 'roro',
      occupancy: 45,
      capacity: 500,
      activeAssets: 18,
      color: '#22c55e',
    });
  };
  const rows = 3;
  const cols = 6;
  const slots: React.JSX.Element[] = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      // Find a vehicle assigned to this slot (1-indexed for row and col in our dummy data format 'R1-01')
      const rowId = row + 1;
      const colId = String(col + 1).padStart(2, '0');
      const slotName = `R${rowId}-${colId}`;
      let vehicle = allVehicles.find(v => v.slot === slotName);
      if (vehicle && vehicle.status === 'OPERATING') {
        vehicle = undefined;
      }
      
      slots.push(
        <VehicleSlot
          key={`roro-${row}-${col}`}
          position={[col * 2.8, 0, row * 5.0]}
          vehicle={vehicle}
          isFilteredOut={hasActiveFilters && vehicle ? !filteredVehicleIds.has(vehicle.id) : false}
        />
      );
    }
  }

  return (
    <group position={[25, 0, -22]}>
      {/* Area base */}
      <mesh position={[7, 0.02, 5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow onClick={handleAreaClick}>
        <planeGeometry args={[22, 20]} />
        <meshStandardMaterial color="#131520" roughness={0.95} />
      </mesh>

      {/* Area border — green accent */}
      <mesh position={[7, 0.04, -5.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[23, 0.08]} />
        <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[7, 0.04, 15.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[23, 0.08]} />
        <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.5} />
      </mesh>

      {slots}

      {allVehicles
        .filter((v) => v.status === 'OPERATING')
        .map((v) => (
          <AnimatedVehicle
            key={`anim-${v.id}`}
            vehicle={v}
            isFilteredOut={hasActiveFilters ? !filteredVehicleIds.has(v.id) : false}
          />
        ))}
    </group>
  );
});
