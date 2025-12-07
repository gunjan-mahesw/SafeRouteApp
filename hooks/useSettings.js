// hooks/useSettings.js
import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SettingsContext = createContext(null);
const SETTINGS_KEY = 'SAFEROUTE_SETTINGS';

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState({
    darkMode: false,
    locationEnabled: true,
    sosEnabled: true,
    loaded: false,
  });

  // Load from storage on first mount
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(SETTINGS_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          setSettings(prev => ({
            ...prev,
            ...parsed,
            loaded: true,
          }));
        } else {
          setSettings(prev => ({ ...prev, loaded: true }));
        }
      } catch (e) {
        setSettings(prev => ({ ...prev, loaded: true }));
      }
    })();
  }, []);

  // Save when values change
  useEffect(() => {
    if (!settings.loaded) return;
    const toSave = {
      darkMode: settings.darkMode,
      locationEnabled: settings.locationEnabled,
      sosEnabled: settings.sosEnabled,
    };
    AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(toSave)).catch(() => {});
  }, [settings.darkMode, settings.locationEnabled, settings.sosEnabled, settings.loaded]);

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSetting }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings must be used inside SettingsProvider');
  }
  return ctx;
}
