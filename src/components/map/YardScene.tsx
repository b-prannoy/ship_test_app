'use client';

import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { Ground } from './Ground';
import { Roads } from './Roads';
import { StorageArea } from './StorageArea';
import { RoRoArea } from './RoRoArea';
import { BreakBulkArea } from './BreakBulkArea';
import { FloatingLabel } from './FloatingLabel';
import { YardLighting } from './YardLighting';
import { useCameraStore } from '@/store/cameraStore';
import { CAMERA_INTRO } from '@/constants';
import * as THREE from 'three';

function CameraAnimator() {
  const { pendingView, clearPending, controls } = useCameraStore();
  // Cache Vector3 instances to avoid per-frame allocations (fixes memory crash)
  const posVec = useRef(new THREE.Vector3());
  const tgtVec = useRef(new THREE.Vector3());
  const destVec = useRef(new THREE.Vector3());
  
  useFrame((state) => {
    if (!pendingView) return;
    
    posVec.current.set(pendingView.position[0], pendingView.position[1], pendingView.position[2]);
    tgtVec.current.set(pendingView.target[0], pendingView.target[1], pendingView.target[2]);
    
    // Smooth lerp — use 0.04 for cinematic feel
    state.camera.position.lerp(posVec.current, 0.04);
    
    if (controls) {
      controls.target.lerp(tgtVec.current, 0.04);
      controls.update();
    }
    
    // Check if we reached destination
    const distPos = state.camera.position.distanceTo(posVec.current);
    if (distPos < 0.15) {
      state.camera.position.copy(posVec.current);
      if (controls) {
        controls.target.copy(tgtVec.current);
        controls.update();
      }
      clearPending();
    }
  });
  
  return null;
}

function SceneControls() {
  const registerControls = useCameraStore((s) => s.registerControls);

  useEffect(() => {
    return () => registerControls(null);
  }, [registerControls]);

  return (
    <OrbitControls
      ref={(controls: OrbitControlsImpl | null) => registerControls(controls)}
      enableDamping
      dampingFactor={0.08}
      minDistance={15}
      maxDistance={120}
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI / 2.2}
      enablePan
      panSpeed={0.8}
      rotateSpeed={0.5}
      zoomSpeed={0.8}
    />
  );
}

/** Fires the intro camera sweep once on scene mount */
function IntroTrigger() {
  const playIntro = useCameraStore((s) => s.playIntro);
  const introPlayed = useCameraStore((s) => s.introPlayed);
  
  useEffect(() => {
    if (!introPlayed) {
      // Small delay so the scene renders first
      const timer = setTimeout(() => playIntro(), 300);
      return () => clearTimeout(timer);
    }
  }, [playIntro, introPlayed]);
  
  return null;
}

function YardContent() {
  return (
    <>
      <YardLighting />
      <SceneControls />
      <CameraAnimator />
      <IntroTrigger />
      <Ground />
      <Roads />
      <StorageArea />
      <RoRoArea />
      <BreakBulkArea />
      <FloatingLabel
        position={[-3, 8, -18]}
        text="Storage Area"
        subtext="Blocks A1–B2 · 68% occupied"
        color="#3b82f6"
      />
      <FloatingLabel
        position={[36, 8, -18]}
        text="RoRo Area"
        subtext="18 Vehicles · 3 Rows"
        color="#22c55e"
      />
      <FloatingLabel
        position={[5, 8, 20]}
        text="Break Bulk"
        subtext="8 Cargo Items · 466t"
        color="#f59e0b"
      />
    </>
  );
}

function SceneLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
        <span className="text-xs text-gray-500 font-medium tracking-wider uppercase">
          Loading 3D Yard...
        </span>
      </div>
    </div>
  );
}

export function YardScene() {
  return (
    <div className="absolute inset-0">
      <Suspense fallback={<SceneLoader />}>
        <Canvas
          shadows
          camera={{
            position: CAMERA_INTRO.position,
            fov: 50,
            near: 0.1,
            far: 500,
          }}
          gl={{
            antialias: true,
            toneMapping: 3,
            toneMappingExposure: 1.1,
          }}
          dpr={[1, 2]}
          className="!absolute inset-0"
        >
          <fog attach="fog" args={['#0a0a0b', 60, 160]} />
          <YardContent />
        </Canvas>
      </Suspense>
    </div>
  );
}
