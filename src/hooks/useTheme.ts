'use client';

import { useEffect } from 'react';
import { useSettingsStore } from '@/store/settingsStore';
import { THEMES } from '@/constants';

/**
 * Applies the active theme class to the <html> element.
 * Reacts to changes in the settings store theme property.
 */
export function useTheme() {
  const theme = useSettingsStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    
    // Remove all theme classes
    Object.values(THEMES).forEach((t) => {
      root.classList.remove(t.className);
    });

    // Apply the new theme class (dark is the default via CSS, no class needed)
    const themeConfig = THEMES[theme];
    if (themeConfig && theme !== 'dark') {
      root.classList.add(themeConfig.className);
    }
  }, [theme]);

  return theme;
}
