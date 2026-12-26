import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { memberApi } from '../api/memberApp';
import { clearJson, readJson, saveJson } from '../storage';
import type { Session } from '../types';

type AuthContextValue = {
  session: Session | null;
  ready: boolean;
  login: (mobileNumber: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void readJson<Session>().then((stored) => {
      setSession(stored);
      setReady(true);
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      ready,
      login: async (mobileNumber, password) => {
        const next = await memberApi.login(mobileNumber, password);
        setSession(next);
        await saveJson(next);
      },
      logout: async () => {
        setSession(null);
        await clearJson();
      },
    }),
    [session, ready]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
