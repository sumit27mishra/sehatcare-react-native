import React, { createContext, useContext, useMemo, useState } from 'react';
import type { Role } from '../types';

type SessionContextValue = {
  role: Role | null;
  token: string | null;
  patientProfile: Record<string, string> | null;
  setSession: (role: Role, token?: string) => void;
  setPatientProfile: (profile: Record<string, string>) => void;
  clearSession: () => void;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: React.PropsWithChildren) {
  const [role, setRole] = useState<Role | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [patientProfile, setPatientProfileState] = useState<Record<string, string> | null>(null);

  const value = useMemo(() => ({
    role, 
    token,
    patientProfile,
    setSession: (nextRole: Role, nextToken = 'demo-token') => { setRole(nextRole); setToken(nextToken); },
    setPatientProfile: (profile: Record<string, string>) => { setPatientProfileState(prev => ({ ...prev, ...profile })); },
    clearSession: () => { setRole(null); setToken(null); setPatientProfileState(null); },
  }), [role, token, patientProfile]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) throw new Error('useSession must be used inside SessionProvider');
  return context;
}
