// ============================================================
// Application Constants
// ============================================================

export const APP_NAME = 'PORTVIEW';
export const TERMINAL_NAME = 'Port of Rotterdam — Terminal 7';

// Camera defaults
export const CAMERA_DEFAULTS = {
  position: [45, 40, 55] as [number, number, number],
  target: [0, 0, 0] as [number, number, number],
  fov: 50,
  near: 0.1,
  far: 500,
};

export const CAMERA_INTRO = {
  position: [120, 80, 120] as [number, number, number],
  target: [0, 0, 0] as [number, number, number],
};

export const CAMERA_PRESETS = {
  overview: { position: [45, 40, 55] as [number, number, number], target: [0, 0, 0] as [number, number, number], label: 'Overview' },
  storage: { position: [-5, 25, 5] as [number, number, number], target: [-3, 0, -14] as [number, number, number], label: 'Storage' },
  roro: { position: [38, 22, 5] as [number, number, number], target: [32, 0, -12] as [number, number, number], label: 'RoRo' },
  breakbulk: { position: [5, 22, 30] as [number, number, number], target: [-3, 0, 20] as [number, number, number], label: 'Break Bulk' },
  topDown: { position: [0, 80, 0.01] as [number, number, number], target: [0, 0, 0] as [number, number, number], label: 'Top Down' },
} as const;

// Area colors
export const AREA_COLORS = {
  storage: '#3b82f6',
  roro: '#22c55e',
  breakbulk: '#f59e0b',
} as const;

// Simulation intervals
export const SIMULATION = {
  normalInterval: 6000,
  demoInterval: 2500,
  initialDelay: 3000,
  jitterRange: 1000,
} as const;

// Keyboard shortcut definitions
export const KEYBOARD_SHORTCUTS = [
  { key: 'f', label: 'Focus Selected', description: 'Focus on selected object' },
  { key: 'r', label: 'Reset Camera', description: 'Reset camera to overview' },
  { key: 'm', label: 'Mini Map', description: 'Toggle mini map' },
  { key: 'n', label: 'Notifications', description: 'Toggle notifications' },
  { key: 'd', label: 'Demo Mode', description: 'Toggle demo mode' },
  { key: ',', label: 'Settings', description: 'Open settings' },
  { key: 'Ctrl+K', label: 'Command Palette', description: 'Open command palette' },
  { key: 'Escape', label: 'Close', description: 'Close panel / deselect' },
] as const;

// Theme definitions
export const THEMES = {
  dark: {
    id: 'dark' as const,
    label: 'Dark Operations',
    className: 'theme-dark',
  },
  light: {
    id: 'light' as const,
    label: 'Light Enterprise',
    className: 'theme-light',
  },
  night: {
    id: 'night' as const,
    label: 'Night Shift',
    className: 'theme-night',
  },
} as const;

// Export file types
export const EXPORT_TYPES = {
  yardSnapshot: { label: 'Yard Snapshot', format: 'JSON', icon: 'Map' },
  containerList: { label: 'Container List', format: 'CSV', icon: 'Container' },
  vehicleReport: { label: 'Vehicle Report', format: 'CSV', icon: 'Car' },
  cargoReport: { label: 'Cargo Report', format: 'CSV', icon: 'Package' },
} as const;
