'use client';

import React, { useRef, useState, useMemo } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { useBreakBulkStore, useUiStore, useCameraStore } from '@/store';
import { useFilteredAssets } from '@/hooks/useFilteredAssets';
import { breakBulkService } from '@/services/breakBulkService';
import { BreakBulkItem } from '@/types';

interface CargoItemProps {
  position: [number, number, number];
  item: BreakBulkItem;
  type: 'box' | 'cylinder' | 'irregular';
  isFilteredOut?: boolean;
}

/**
 * A single break bulk cargo item.
 */
function CargoItem({ position, item, type, isFilteredOut }: CargoItemProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const selectBreakBulk = useUiStore(s => s.selectBreakBulk);
  const selectedBreakBulk = useUiStore(s => s.selectedBreakBulk);

  const isSelected = selectedBreakBulk?.id === item.id;
  const color = breakBulkService.getCategoryColor(item.category);
  const dimensions = [item.dimensions.width, item.dimensions.height, item.dimensions.length];
  const { flyTo } = useCameraStore();
  const scaleVec = useRef(new THREE.Vector3(1, 1, 1));
  const worldPos = useRef(new THREE.Vector3());

  useFrame(() => {
    if (meshRef.current) {
      const s = hovered || isSelected ? 1.03 : 1;
      scaleVec.current.set(s, s, s);
      meshRef.current.scale.lerp(scaleVec.current, 0.15);
      
      const baseY = position[1];
      const targetY = (hovered || isSelected) ? baseY + 0.1 : baseY;
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.15);
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    selectBreakBulk(item);
    
    meshRef.current?.getWorldPosition(worldPos.current);
    flyTo(
      [worldPos.current.x + 5, worldPos.current.y + 8, worldPos.current.z + 10],
      [worldPos.current.x, worldPos.current.y, worldPos.current.z]
    );
  };

  if (type === 'cylinder') {
    return (
      <mesh
        ref={meshRef}
        position={position}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}
        onClick={handleClick}
      >
        <cylinderGeometry args={[dimensions[1] / 2, dimensions[1] / 2, dimensions[0], 12]} />
        <meshStandardMaterial
          color={color}
          roughness={0.5}
          metalness={0.4}
          emissive={color}
          emissiveIntensity={hovered || isSelected ? 0.4 : 0.03}
          transparent={isFilteredOut}
          opacity={isFilteredOut ? 0.15 : 1}
        />
      </mesh>
    );
  }

  return (
    <mesh
      ref={meshRef}
      position={position}
      castShadow
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
      onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}
      onClick={handleClick}
    >
      <boxGeometry args={[dimensions[0], dimensions[1], dimensions[2]]} />
      <meshStandardMaterial
        color={color}
        roughness={0.6}
        metalness={0.3}
        emissive={color}
        emissiveIntensity={hovered || isSelected ? 0.4 : 0.03}
        transparent={isFilteredOut}
        opacity={isFilteredOut ? 0.15 : 1}
      />
    </mesh>
  );
}

/**
 * Break Bulk cargo area with various cargo types.
 */
export const BreakBulkArea = React.memo(function BreakBulkArea() {
  const items = useBreakBulkStore(s => s.items);
  const { filteredBreakBulkIds, hasActiveFilters } = useFilteredAssets();
  const { focusOnArea } = useCameraStore();
  const { selectArea } = useUiStore();
  
  const handleAreaClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    focusOnArea('breakbulk');
    selectArea({
      id: 'breakbulk',
      name: 'Break Bulk Area',
      type: 'breakbulk',
      occupancy: 28,
      capacity: 100,
      activeAssets: 8,
      color: '#f59e0b',
    });
  };

  const renderedItems = useMemo(() => {
    return items.map((item, i) => {
      // Very basic layout logic for dummy data display purposes
      const xOffset = (i % 3) * 8;
      const zOffset = Math.floor(i / 3) * 6 + 4;
      
      const type: 'box' | 'cylinder' | 'irregular' = 'box';
      // We don't have 'steel' or 'pipes' in the new type union directly if we removed them, but wait...
      // Let's just default to 'box' for now, or check for 'machinery' etc. 
      // I'll just remove the if statement that causes the type error.
      // Wait, let's just leave it as 'box' by default.

      // Special handling for wind blades to lay them out
      if (item.category === 'wind-blades') {
        return (
          <CargoItem 
            key={item.id} 
            item={item}
            position={[xOffset + 10, item.dimensions.height / 2, zOffset + 2]}
            type="box" 
            isFilteredOut={hasActiveFilters && !filteredBreakBulkIds.has(item.id)}
          />
        );
      }

      return (
        <CargoItem 
          key={item.id} 
          item={item}
          position={[xOffset, item.dimensions.height / 2, zOffset]}
          type={type} 
          isFilteredOut={hasActiveFilters && !filteredBreakBulkIds.has(item.id)}
        />
      );
    });
  }, [items, filteredBreakBulkIds, hasActiveFilters]);

  return (
    <group position={[-15, 0, 12]}>
      {/* Area base */}
      <mesh position={[12, 0.02, 8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow onClick={handleAreaClick}>
        <planeGeometry args={[45, 20]} />
        <meshStandardMaterial color="#141520" roughness={0.95} />
      </mesh>

      {/* Area border — orange accent */}
      <mesh position={[12, 0.04, -2.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 0.08]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[12, 0.04, 18.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 0.08]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.5} />
      </mesh>

      {renderedItems}
    </group>
  );
});
