'use client';

import React from 'react';
import { Html } from '@react-three/drei';

interface FloatingLabelProps {
  position: [number, number, number];
  text: string;
  subtext?: string;
  color: string;
}

/**
 * A floating HTML label rendered in 3D space above yard areas.
 * Uses @react-three/drei Html component for crisp text rendering.
 */
export function FloatingLabel({ position, text, subtext, color }: FloatingLabelProps) {
  return (
    <Html position={position} center distanceFactor={40} zIndexRange={[10, 0]}>
      <div className="pointer-events-none select-none flex flex-col items-center">
        <div
          className="px-3 py-1.5 rounded-lg backdrop-blur-md border text-center whitespace-nowrap"
          style={{
            backgroundColor: `${color}18`,
            borderColor: `${color}40`,
            boxShadow: `0 0 20px ${color}15`,
          }}
        >
          <span
            className="text-xs font-bold tracking-wider uppercase"
            style={{ color }}
          >
            {text}
          </span>
          {subtext && (
            <span className="block text-[9px] text-gray-400 mt-0.5 font-medium">
              {subtext}
            </span>
          )}
        </div>
        {/* Connector line */}
        <div
          className="w-px h-6"
          style={{
            background: `linear-gradient(to bottom, ${color}60, transparent)`,
          }}
        />
      </div>
    </Html>
  );
}
