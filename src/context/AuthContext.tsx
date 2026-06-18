import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { AuthUser } from '../types';
import { GUEST_USER } from '../data/mockData';
import { calculateLevel } from '../utils/gamification';

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  signUp: (username: string, email: string, password: string) => Promise<boolean>;
  continueAsGuest: () => void;
  logout: () => void;
  updateUser: (updates: Partial<AuthUser>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_CREDENTIALS: Record<string, { password: string; user: AuthUser }> = {
  questmaster: {
    password: 'quest123',
    user: {
      id: 'u1',
      username: 'RabatRanger',
      bio: 'Conquering every corner of Rabat 🗺️',
      xp: 4850,
      level: 10,
      questsCompleted: 52,
      email: 'quest@example.com',
      leaderboardRank: 2,
    },
  },
  medinalens: {
    password: 'photo123',
    user: {
      id: 'u2',
      username: 'MedinaLens',
      bio: 'Photography quests across the medina 📸',
      xp: 6200,
      level: 13,
      questsCompleted: 68,
      email: 'pixel@example.com',
      leaderboardRank: 1,
    },
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (username: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    const key = username.toLowerCase().replace(/\s/g, '');
    const cred = MOCK_CREDENTIALS[key];

    if (cred && cred.password === password) {
      setUser(cred.user);
      setIsLoading(false);
      return true;
    }

    if (password.length >= 6) {
      setUser({
        id: `u_${Date.now()}`,
        username,
        bio: 'New adventurer on Side Quest',
        xp: 0,
        level: 1,
        questsCompleted: 0,
        email: `${username}@example.com`,
      });
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  }, []);

  const signUp = useCallback(async (username: string, _email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    if (username.length >= 3 && password.length >= 6) {
      setUser({
        id: `u_${Date.now()}`,
        username,
        bio: 'New adventurer on Side Quest',
        xp: 0,
        level: 1,
        questsCompleted: 0,
        email: _email,
      });
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  }, []);

  const continueAsGuest = useCallback(() => {
    setUser({ ...GUEST_USER });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateUser = useCallback((updates: Partial<AuthUser>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      if (updates.xp !== undefined) {
        updated.level = calculateLevel(updates.xp);
      }
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signUp,
        continueAsGuest,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
