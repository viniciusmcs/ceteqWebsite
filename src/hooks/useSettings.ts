import { useState } from 'react';
import { getSettings, updateSettings } from '../services/settingsService';
import type { InstitutionSettings } from '../types/settings';

export function useSettings() {
  const [settings, setSettings] = useState<InstitutionSettings>(() => getSettings());

  const saveSettings = (data: InstitutionSettings) => {
    const updated = updateSettings(data);
    setSettings(updated);
  };

  return {
    settings,
    saveSettings,
  };
}
