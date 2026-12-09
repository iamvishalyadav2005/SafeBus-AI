'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Role, UserSession } from '@/types';

export interface DemoAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  subtitle: string;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: 'usr-admin-1',
    name: 'Transport Controller',
    email: 'admin@safebus.demo',
    password: 'admin123',
    role: 'admin',
    subtitle: 'School Command Center',
  },
  {
    id: 'usr-parent-1',
    name: 'Priya Sharma',
    email: 'parent@safebus.demo',
    password: 'parent123',
    role: 'parent',
    subtitle: 'Parent Mobile PWA',
  },
  {
    id: 'usr-driver-1',
    name: 'Rajesh Kumar',
    email: 'driver@safebus.demo',
    password: 'driver123',
    role: 'driver',
    subtitle: 'Bus Driver Tablet',
  },
];

export const ROLE_HOME: Record<Role, string> = {
  admin: '/admin',
  parent: '/parent',
  driver: '/driver',
};

interface AuthState {
  session: UserSession | null;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
  loginWithCredentials: (
    email: string,
    password: string
  ) => { ok: true; session: UserSession } | { ok: false; error: string };
  loginAsRole: (role: Role) => UserSession;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      hasHydrated: false,
      setHasHydrated: (value) => set({ hasHydrated: value }),
      loginWithCredentials: (email, password) => {
        const normalized = email.trim().toLowerCase();
        const match = DEMO_ACCOUNTS.find(
          (acc) => acc.email === normalized && acc.password === password
        );
        if (!match) {
          return {
            ok: false,
            error: 'Invalid demo credentials. Use one of the demo accounts below.',
          };
        }
        const session: UserSession = {
          id: match.id,
          name: match.name,
          email: match.email,
          role: match.role,
        };
        set({ session });
        return { ok: true, session };
      },
      loginAsRole: (role) => {
        const match =
          DEMO_ACCOUNTS.find((acc) => acc.role === role) ?? DEMO_ACCOUNTS[0]!;
        const session: UserSession = {
          id: match.id,
          name: match.name,
          email: match.email,
          role: match.role,
        };
        set({ session });
        return session;
      },
      logout: () => set({ session: null }),
    }),
    {
      name: 'safebus-auth',
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
