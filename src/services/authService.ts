import type { User } from '../types/user';
import { ADMIN_CREDENTIALS, STORAGE_KEYS } from '../utils/constants';
import { safeGetItem, safeRemoveItem, safeSetItem } from '../utils/storage';

const adminUser: User = {
  id: 'admin-ceteq',
  email: ADMIN_CREDENTIALS.email,
  name: 'Administrador CETEQ',
  role: 'admin',
};

export function login(email: string, password: string): User | null {
  if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
    safeSetItem(STORAGE_KEYS.SESSION, adminUser);
    return adminUser;
  }

  return null;
}

export function logout(): void {
  safeRemoveItem(STORAGE_KEYS.SESSION);
}

export function getCurrentUser(): User | null {
  return safeGetItem<User>(STORAGE_KEYS.SESSION);
}

export function isAuthenticated(): boolean {
  return !!getCurrentUser();
}
