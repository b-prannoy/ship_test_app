import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeType = 'dark' | 'light' | 'night';

export interface NotificationPreferences {
  container: boolean;
  vehicle: boolean;
  cargo: boolean;
  area: boolean;
  system: boolean;
}

interface SettingsState {
  theme: ThemeType;
  demoMode: boolean;
  demoPaused: boolean;
  animationSpeed: number; // 0.5 to 2, multiplier
  cameraSensitivity: number; // 0.5 to 2, multiplier
  soundEnabled: boolean;
  notificationPreferences: NotificationPreferences;
  miniMapVisible: boolean;
  
  setTheme: (theme: ThemeType) => void;
  setDemoMode: (enabled: boolean) => void;
  setDemoPaused: (paused: boolean) => void;
  toggleDemoMode: () => void;
  setAnimationSpeed: (speed: number) => void;
  setCameraSensitivity: (sensitivity: number) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setNotificationPreference: (type: keyof NotificationPreferences, enabled: boolean) => void;
  setMiniMapVisible: (visible: boolean) => void;
  toggleMiniMap: () => void;
  resetSettings: () => void;
}

const defaultSettings = {
  theme: 'dark' as ThemeType,
  demoMode: false,
  demoPaused: false,
  animationSpeed: 1,
  cameraSensitivity: 1,
  soundEnabled: false,
  miniMapVisible: true,
  notificationPreferences: {
    container: true,
    vehicle: true,
    cargo: true,
    area: true,
    system: true,
  } as NotificationPreferences,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaultSettings,
      setTheme: (theme) => set({ theme }),
      setDemoMode: (demoMode) => set({ demoMode, demoPaused: false }),
      setDemoPaused: (demoPaused) => set({ demoPaused }),
      toggleDemoMode: () => set((s) => ({ demoMode: !s.demoMode, demoPaused: false })),
      setAnimationSpeed: (animationSpeed) => set({ animationSpeed }),
      setCameraSensitivity: (cameraSensitivity) => set({ cameraSensitivity }),
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      setNotificationPreference: (type, enabled) =>
        set((s) => ({
          notificationPreferences: { ...s.notificationPreferences, [type]: enabled },
        })),
      setMiniMapVisible: (miniMapVisible) => set({ miniMapVisible }),
      toggleMiniMap: () => set((s) => ({ miniMapVisible: !s.miniMapVisible })),
      resetSettings: () => set(defaultSettings),
    }),
    {
      name: 'port-terminal-settings',
    }
  )
);
