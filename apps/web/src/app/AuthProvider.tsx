import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

interface AuthState {
  session: Session | null;
  loading: boolean;
  recovery: boolean;
}
const AuthContext = createContext<AuthState>({ session: null, loading: true, recovery: false });

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [state, setState] = useState<AuthState>({ session: null, loading: Boolean(supabase), recovery: false });
  useEffect(() => {
    if (!supabase) return;
    let previousUser: string | undefined;
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (previousUser !== session?.user.id) {
        queryClient.removeQueries({ queryKey: ['me'] });
        queryClient.removeQueries({ queryKey: ['learning'] });
        queryClient.removeQueries({ queryKey: ['exercises'] });
        queryClient.removeQueries({ queryKey: ['reviews'] });
        queryClient.removeQueries({ queryKey: ['journal'] });
        previousUser = session?.user.id;
      }
      setState((current) => ({ session, loading: false, recovery: Boolean(session && (event === 'PASSWORD_RECOVERY' || current.recovery)) }));
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient]);
  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
