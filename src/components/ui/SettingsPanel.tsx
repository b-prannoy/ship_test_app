'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, X, Moon, Sun, Monitor, Volume2, VolumeX, PlaySquare, RotateCcw, Bell, Container, Car, Package, AlertCircle } from 'lucide-react';
import { useSettingsStore, ThemeType, NotificationPreferences } from '@/store/settingsStore';
import { cn } from '@/utils/cn';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose }) => {
  const {
    theme,
    demoMode,
    animationSpeed,
    cameraSensitivity,
    soundEnabled,
    notificationPreferences,
    setTheme,
    setDemoMode,
    setAnimationSpeed,
    setCameraSensitivity,
    setSoundEnabled,
    setNotificationPreference,
    resetSettings
  } = useSettingsStore();

  const themes: { id: ThemeType; label: string; icon: React.ReactNode; description: string }[] = [
    { id: 'dark', label: 'Dark Operations', icon: <Moon size={18} />, description: 'Default dark theme' },
    { id: 'light', label: 'Light Enterprise', icon: <Sun size={18} />, description: 'Clean light interface' },
    { id: 'night', label: 'Night Shift', icon: <Monitor size={18} />, description: 'Deep indigo tones' },
  ];

  const notifTypes: { key: keyof NotificationPreferences; label: string; icon: React.ReactNode }[] = [
    { key: 'container', label: 'Container', icon: <Container size={14} className="text-blue-400" /> },
    { key: 'vehicle', label: 'Vehicle', icon: <Car size={14} className="text-green-400" /> },
    { key: 'cargo', label: 'Cargo', icon: <Package size={14} className="text-amber-400" /> },
    { key: 'system', label: 'System', icon: <AlertCircle size={14} className="text-red-400" /> },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-16 right-4 w-96 max-w-[calc(100vw-2rem)] max-h-[calc(100vh-5rem)] bg-surface-elevated border border-border rounded-xl shadow-modal z-50 overflow-hidden flex flex-col"
            role="dialog"
            aria-label="Settings"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Settings className="text-primary" size={20} />
                <h2 className="text-lg font-semibold text-foreground">Preferences</h2>
              </div>
              <button
                onClick={onClose}
                className="p-1 hover:bg-white/[0.06] rounded-lg text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close settings"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-8 scrollbar-thin">
              
              {/* Theme Selection */}
              <section className="space-y-3">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Theme</h3>
                <div className="grid gap-2">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 text-left",
                        theme === t.id 
                          ? "bg-primary/10 border-primary/30 text-primary" 
                          : "bg-white/[0.02] border-border text-foreground hover:bg-white/[0.04] hover:border-white/[0.1]"
                      )}
                    >
                      {t.icon}
                      <div>
                        <span className="font-medium text-sm">{t.label}</span>
                        <p className="text-[10px] text-muted-foreground">{t.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {/* Demo Mode */}
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
                      <PlaySquare size={16} className="text-success" />
                      Demo Mode
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">Simulate yard operations and events</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer"
                      checked={demoMode}
                      onChange={(e) => setDemoMode(e.target.checked)}
                      aria-label="Toggle demo mode"
                    />
                    <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-muted-foreground after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-success"></div>
                  </label>
                </div>
              </section>

              {/* Notification Preferences */}
              <section className="space-y-3">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                  <Bell size={14} />
                  Notifications
                </h3>
                <div className="space-y-2">
                  {notifTypes.map((nt) => (
                    <div key={nt.key} className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-border">
                      <div className="flex items-center gap-2.5">
                        {nt.icon}
                        <span className="text-sm text-foreground">{nt.label}</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={notificationPreferences[nt.key]}
                          onChange={(e) => setNotificationPreference(nt.key, e.target.checked)}
                          aria-label={`Toggle ${nt.label} notifications`}
                        />
                        <div className="w-9 h-5 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-muted-foreground after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary/80"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </section>

              {/* Sliders */}
              <section className="space-y-5">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Experience</h3>
                
                {/* Animation Speed */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-sm text-foreground">Animation Speed</label>
                    <span className="text-xs font-mono text-primary">{animationSpeed.toFixed(1)}x</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.1" 
                    max="3" 
                    step="0.1"
                    value={animationSpeed}
                    onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                    aria-label="Animation speed"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground px-1">
                    <span>Slower</span>
                    <span>Faster</span>
                  </div>
                </div>

                {/* Camera Sensitivity */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-sm text-foreground">Camera Sensitivity</label>
                    <span className="text-xs font-mono text-primary">{cameraSensitivity.toFixed(1)}x</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.1" 
                    max="2" 
                    step="0.1"
                    value={cameraSensitivity}
                    onChange={(e) => setCameraSensitivity(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                    aria-label="Camera sensitivity"
                  />
                </div>
              </section>

              {/* Sound */}
              <section className="space-y-3 border-t border-border pt-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-foreground">UI Sounds</h3>
                    <p className="text-xs text-muted-foreground mt-1">Enable subtle interaction sounds</p>
                  </div>
                  <button
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className={cn(
                      "p-2 rounded-lg transition-colors border",
                      soundEnabled 
                        ? "bg-primary/10 border-primary/30 text-primary" 
                        : "bg-white/[0.02] border-border text-muted-foreground hover:text-foreground"
                    )}
                    aria-label={soundEnabled ? 'Disable sounds' : 'Enable sounds'}
                  >
                    {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                  </button>
                </div>
              </section>

            </div>

            {/* Footer */}
            <div className="p-4 border-t border-border flex justify-end">
              <button
                onClick={resetSettings}
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground bg-white/[0.03] hover:bg-white/[0.06] rounded-md transition-colors"
                aria-label="Reset all settings to defaults"
              >
                <RotateCcw size={14} />
                Reset Defaults
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
