import { create } from 'zustand';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { CAMERA_DEFAULTS, CAMERA_INTRO, CAMERA_PRESETS } from '@/constants';

// Area-specific camera presets (world coordinates)
export const AREA_CAMERAS: Record<string, { position: [number, number, number]; target: [number, number, number] }> = {
  storage: CAMERA_PRESETS.storage,
  A1:      { position: [-18, 15, -10], target: [-15, 0, -22] },
  A2:      { position: [-5, 15, -10], target: [-3, 0, -22] },
  B1:      { position: [-18, 15, -5], target: [-15, 0, -14] },
  B2:      { position: [-5, 15, -5], target: [-3, 0, -14] },
  roro:    CAMERA_PRESETS.roro,
  breakbulk: CAMERA_PRESETS.breakbulk,
};

interface CameraView {
  position: [number, number, number];
  target: [number, number, number];
}

interface CameraStore {
  controls: OrbitControlsImpl | null;
  /** Pending animated transition target — read by CameraAnimator */
  pendingView: CameraView | null;
  /** Whether the camera is currently animating */
  isAnimating: boolean;
  /** Whether the intro animation has been played */
  introPlayed: boolean;

  registerControls: (controls: OrbitControlsImpl | null) => void;
  resetCamera: () => void;
  setTopView: () => void;
  setPerspectiveView: () => void;
  fitEntireYard: () => void;
  /** Fly camera smoothly to an arbitrary position/target */
  flyTo: (position: [number, number, number], target: [number, number, number]) => void;
  /** Fly camera to a named area */
  focusOnArea: (areaId: string) => void;
  /** Fly to a named preset */
  goToPreset: (presetId: keyof typeof CAMERA_PRESETS) => void;
  /** Called by CameraAnimator when animation completes */
  clearPending: () => void;
  setAnimating: (v: boolean) => void;
  /** Mark intro as played */
  setIntroPlayed: () => void;
  /** Play intro animation (from far to default) */
  playIntro: () => void;
}

export const useCameraStore = create<CameraStore>((set, get) => ({
  controls: null,
  pendingView: null,
  isAnimating: false,
  introPlayed: false,

  registerControls: (controls) => set({ controls }),

  resetCamera: () => set({ pendingView: { position: CAMERA_DEFAULTS.position, target: CAMERA_DEFAULTS.target }, isAnimating: true }),

  setTopView: () => set({ pendingView: CAMERA_PRESETS.topDown, isAnimating: true }),

  setPerspectiveView: () => set({ pendingView: { position: CAMERA_DEFAULTS.position, target: CAMERA_DEFAULTS.target }, isAnimating: true }),

  fitEntireYard: () => set({ pendingView: { position: [60, 50, 70], target: [0, 0, 0] }, isAnimating: true }),

  flyTo: (position, target) =>
    set({ pendingView: { position, target }, isAnimating: true }),

  focusOnArea: (areaId) => {
    const view = AREA_CAMERAS[areaId];
    if (view) {
      set({ pendingView: view, isAnimating: true });
    }
  },

  goToPreset: (presetId) => {
    const preset = CAMERA_PRESETS[presetId];
    if (preset) {
      set({ pendingView: { position: [...preset.position], target: [...preset.target] }, isAnimating: true });
    }
  },

  clearPending: () => set({ pendingView: null, isAnimating: false }),
  setAnimating: (v) => set({ isAnimating: v }),
  setIntroPlayed: () => set({ introPlayed: true }),

  playIntro: () => {
    if (get().introPlayed) return;
    set({
      pendingView: { position: CAMERA_DEFAULTS.position, target: CAMERA_DEFAULTS.target },
      isAnimating: true,
      introPlayed: true,
    });
  },
}));
