'use client';

import React from 'react';

/**
 * Lighting rig for the 3D yard scene.
 * Combines ambient, directional, and hemisphere lighting
 * for a realistic industrial look.
 */
export function YardLighting() {
  return (
    <>
      {/* Ambient — baseline illumination */}
      <ambientLight intensity={0.3} color="#b0c4de" />

      {/* Main directional — sun/sky simulation */}
      <directionalLight
        position={[50, 80, 30]}
        intensity={0.8}
        color="#e8edf5"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={200}
        shadow-camera-left={-80}
        shadow-camera-right={80}
        shadow-camera-top={80}
        shadow-camera-bottom={-80}
        shadow-bias={-0.001}
      />

      {/* Fill light — soften shadows */}
      <directionalLight
        position={[-30, 40, -20]}
        intensity={0.3}
        color="#8fafc8"
      />

      {/* Hemisphere — sky/ground color blend */}
      <hemisphereLight
        args={['#1a2a4a', '#0a0c12', 0.4]}
      />

      {/* Point lights — industrial yard lamps */}
      <pointLight position={[-20, 15, -15]} intensity={0.4} color="#f59e0b" distance={50} decay={2} />
      <pointLight position={[20, 15, -15]} intensity={0.4} color="#f59e0b" distance={50} decay={2} />
      <pointLight position={[0, 15, 15]} intensity={0.4} color="#f59e0b" distance={50} decay={2} />
      <pointLight position={[35, 15, 0]} intensity={0.3} color="#fbbf24" distance={40} decay={2} />
    </>
  );
}
