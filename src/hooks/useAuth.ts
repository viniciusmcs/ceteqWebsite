import { useMemo, useState } from 'react';
import * as authService from '../services/authService';
import type { User } from '../types/user';

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => authService.getCurrentUser());

  const login = (email: string, password: string): boolean => {
    const authenticatedUser = authService.login(email, password);
    setUser(authenticatedUser);
    return !!authenticatedUser;
  };

  const logout = (): void => {
    authService.logout();
    setUser(null);
  };

  const isAuthenticated = useMemo(() => !!user, [user]);

  return {
    user,
    login,
    logout,
    isAuthenticated,
  };
}
