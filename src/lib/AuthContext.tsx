import React, { useEffect, useState, createContext, useContext, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from './supabase';

type Role = 'user' | 'admin' | 'superadmin';

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  role: Role;
  loading: boolean;
  configured: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null; role: Role }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const deriveRole = (user: User | null): Role => {
  if (!user) return 'user';
  const metaRole = user.user_metadata?.role as Role | undefined;
  if (metaRole === 'admin' || metaRole === 'superadmin') return metaRole;
  return 'user';
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const configured = isSupabaseConfigured();

  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      setLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    if (!configured) return { error: 'Supabase sozlanmagan.', role: 'user' as Role };
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      const freshRole = deriveRole(data?.user ?? null);
      return { error: error?.message ?? null, role: freshRole };
    } catch {
      return { error: 'Server bilan ulanib bo\'lmadi. Internet aloqangizni tekshiring.', role: 'user' as Role };
    }
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    if (!configured) return { error: 'Supabase sozlanmagan.' };
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName, role: 'user' } },
      });
      return { error: error?.message ?? null };
    } catch {
      return { error: 'Server bilan ulanib bo\'lmadi. Internet aloqangizni tekshiring.' };
    }
  };

  const signOut = async () => {
    if (configured) await supabase.auth.signOut();
  };

  const role = deriveRole(user);

  return (
    <AuthContext.Provider value={{ user, session, role, loading, configured, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
