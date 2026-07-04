'use client';

import React, { useRef, useState, useMemo, useEffect } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { useContainerStore, useUiStore, useCameraStore } from '@/store';
import { useFilteredAssets } from '@/hooks/useFilteredAssets';
import { containerService } from '@/services/containerService';
import { containerApi } from '@/services/api';
import { Container } from '@/types';

interface ContainerBlockProps {
  position: [number, number, number];
  blockId: string;
}

/**
 * A single container unit (20ft equivalent).
 */
function ContainerUnit({
  container,
  position,
  scale = [1, 1, 1],
  isFilteredOut,
}: {
  container: Container;
  position: [number, number, number];
  scale?: [number, number, number];
  isFilteredOut?: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const selectContainer = useUiStore(s => s.selectContainer);
  const selectedContainer = useUiStore(s => s.selectedContainer);
  
  const isSelected = selectedContainer?.id === container.id;
  const color = containerService.getStatusColor(container.status);
  const { flyTo } = useCameraStore();
  // Cache target color for smooth transitions
  const targetColor = useRef(new THREE.Color(color));
  const currentColor = useRef(new THREE.Color(color));
  // Cache world position vector
  const worldPos = useRef(new THREE.Vector3());
  const pulse = useRef(0);

  // Update target color when status changes
  useEffect(() => {
    targetColor.current.set(color);
    pulse.current = 1.0; // Trigger pulse on status change
  }, [color]);

  useFrame(() => {
    if (meshRef.current) {
      // Scale lift
      const targetScale = hovered || isSelected ? 1.05 : 1;
      meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale * scale[0], 0.15);
      meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, targetScale * scale[1], 0.15);
      meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, targetScale * scale[2], 0.15);
      
      // Position lift
      const baseHeight = position[1];
      let targetY = (hovered || isSelected) ? baseHeight + 0.2 : baseHeight;
      // Add slight vertical bump during pulse
      if (pulse.current > 0) {
        targetY += pulse.current * 0.15;
      }
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.15);
    }
    // Smooth color transition on status change
    if (materialRef.current) {
      currentColor.current.lerp(targetColor.current, 0.08);
      materialRef.current.color.copy(currentColor.current);
      materialRef.current.emissive.copy(currentColor.current);
      
      let intensity = hovered || isSelected ? 0.6 : 0.05;
      if (pulse.current > 0) {
        intensity += pulse.current * 0.5; // Bright flash that decays
        pulse.current = Math.max(0, pulse.current - 0.03); // Decay
      }
      materialRef.current.emissiveIntensity = intensity;
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      castShadow
      receiveShadow
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
      onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}
      onClick={(e) => {
        e.stopPropagation();
        selectContainer(container);
        containerApi.select(container.id).catch(console.error);
        
        meshRef.current?.getWorldPosition(worldPos.current);
        flyTo(
          [worldPos.current.x + 8, worldPos.current.y + 12, worldPos.current.z + 12],
          [worldPos.current.x, worldPos.current.y, worldPos.current.z]
        );
      }}
    >
      <boxGeometry args={[2.4, 1.2, 1.0]} />
      <meshStandardMaterial
        ref={materialRef}
        color={color}
        roughness={0.6}
        metalness={0.3}
        emissive={color}
        emissiveIntensity={hovered || isSelected ? 0.6 : 0.05}
        transparent={isFilteredOut}
        opacity={isFilteredOut ? 0.15 : 1}
      />
    </mesh>
  );
}

/**
 * A container block — a group of containers arranged in rows, columns, and tiers.
 */
export function ContainerBlock({ position, blockId }: ContainerBlockProps) {
  const allContainers = useContainerStore((s) => s.containers);
  const blockContainers = useMemo(() => 
    allContainers.filter(c => c.area === blockId),
    [allContainers, blockId]
  );

  const { filteredContainerIds, hasActiveFilters } = useFilteredAssets();

  const containerMeshes = blockContainers.map(container => {
    // Subtract 1 because standard grid is 0-indexed for position calc but 1-indexed for data
    const x = (container.column - 1) * 2.6;
    const y = (container.tier - 1) * 1.3 + 0.6;
    const z = (container.row - 1) * 1.2;

    return (
      <ContainerUnit
        key={container.id}
        container={container}
        position={[x, y, z]}
        isFilteredOut={hasActiveFilters && !filteredContainerIds.has(container.id)}
      />
    );
  });

  return <group position={position}>{containerMeshes}</group>;
}

/**
 * The full storage area with multiple container blocks.
 */
export const StorageArea = React.memo(function StorageArea() {
  const { focusOnArea } = useCameraStore();
  const { selectArea } = useUiStore();

  const handleAreaClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    focusOnArea('storage');
    selectArea({
      id: 'storage',
      name: 'Storage Area',
      type: 'storage',
      occupancy: 68,
      capacity: 2500,
      activeAssets: 1850,
      color: '#3b82f6',
    });
  };

  return (
    <group position={[-15, 0, -22]}>
      {/* Block boundary markers */}
      <mesh position={[12, 0.03, 8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow onClick={handleAreaClick}>
        <planeGeometry args={[32, 22]} />
        <meshStandardMaterial color="#141620" roughness={0.95} />
      </mesh>

      {/* Block border lines */}
      <mesh position={[12, 0.04, -3.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[33, 0.08]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[12, 0.04, 19.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[33, 0.08]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.5} />
      </mesh>

      {/* Container Blocks */}
      <ContainerBlock position={[0, 0, 0]} blockId="A1" />
      <ContainerBlock position={[12, 0, 0]} blockId="A2" />
      <ContainerBlock position={[0, 0, 8]} blockId="B1" />
      <ContainerBlock position={[12, 0, 8]} blockId="B2" />
    </group>
  );
});
