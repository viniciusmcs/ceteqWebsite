import type { InstitutionSettings } from '../types/settings';
import { DEFAULT_SETTINGS, STORAGE_KEYS } from '../utils/constants';
import { sanitizeObject } from '../utils/sanitize';
import { safeGetItem, safeSetItem } from '../utils/storage';

export function getSettings(): InstitutionSettings {
  const settings = safeGetItem<InstitutionSettings>(STORAGE_KEYS.SETTINGS);
  if (!settings) {
    return DEFAULT_SETTINGS;
  }
  return sanitizeObject(settings);
}

export function updateSettings(data: InstitutionSettings): InstitutionSettings {
  const sanitized = sanitizeObject(data);
  safeSetItem(STORAGE_KEYS.SETTINGS, sanitized);
  return sanitized;
}
