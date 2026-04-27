import React, {
  createContext, useContext, useState, useEffect, useRef, useCallback,
} from 'react';
import type { Guardian, SOSCase, Language, SOSMode } from '../types';
import * as api from '../services/api';

// ── Types ────────────────────────────────────────────────────

interface ActiveTrip {
  id: string;
  destination: string;
  progress: number;
  riskScore: number;
  danger: boolean;
}

interface AppState {
  // Preferences
  lang: Language;
  setLang: (l: Language) => void;
  sosMode: SOSMode;
  setSosMode: (m: SOSMode) => void;

  // Onboarding
  onboarded: boolean;
  completeOnboarding: () => void;

  // Guardians
  guardians: Guardian[];
  addGuardian: (g: Omit<Guardian, 'id'>) => Promise<void>;

  // Active trip
  activeTrip: ActiveTrip | null;
  startTrip: (destination: string) => Promise<void>;
  endTrip: () => Promise<void>;

  // SOS
  sosCase: SOSCase | null;
  countdown: number;
  triggerSOS: () => Promise<void>;
  cancelSOS: () => Promise<void>;
  dismissConfirmed: () => void;
}

// ── Context ──────────────────────────────────────────────────

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('en');
  const [sosMode, setSosMode] = useState<SOSMode>('covert');
  const [onboarded, setOnboarded] = useState(false);
  const [guardians, setGuardians] = useState<Guardian[]>([]);
  const [activeTrip, setActiveTrip] = useState<ActiveTrip | null>(null);
  const [sosCase, setSOSCase] = useState<SOSCase | null>(null);
  const [countdown, setCountdown] = useState(15);

  const progressTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const countdownTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Load initial guardians
  useEffect(() => {
    api.fetchGuardians().then(setGuardians).catch(() => {});
  }, []);

  const completeOnboarding = useCallback(() => setOnboarded(true), []);

  const addGuardianFn = useCallback(async (g: Omit<Guardian, 'id'>) => {
    const created = await api.addGuardian(g);
    setGuardians((prev) => [...prev, created]);
  }, []);

  const startTrip = useCallback(async (destination: string) => {
    const tripId = await api.startTrip({ destination, origin: 'Current location' });
    setActiveTrip({ id: tripId, destination, progress: 0.1, riskScore: 18, danger: false });

    // Advance progress every 600ms
    progressTimer.current = setInterval(() => {
      setActiveTrip((prev) => {
        if (!prev) return null;
        const jitter = Math.random() * 3 - 1.5;
        return {
          ...prev,
          progress: Math.min(prev.progress + 0.005, 1),
          riskScore: Math.max(5, Math.min(40, prev.riskScore + jitter)),
        };
      });
    }, 600);
  }, []);

  const endTrip = useCallback(async () => {
    if (progressTimer.current) clearInterval(progressTimer.current);
    if (countdownTimer.current) clearInterval(countdownTimer.current);
    if (activeTrip) await api.endTrip(activeTrip.id).catch(() => {});
    setActiveTrip(null);
    setSOSCase(null);
  }, [activeTrip]);

  const triggerSOS = useCallback(async () => {
    if (!activeTrip) return;
    setActiveTrip((prev) => prev ? { ...prev, danger: true, riskScore: 88 } : null);
    const sos = await api.triggerSOS({ tripId: activeTrip.id, reason: 'manual' });
    setSOSCase(sos);
    setCountdown(15);
    countdownTimer.current = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          if (countdownTimer.current) clearInterval(countdownTimer.current);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
  }, [activeTrip]);

  const cancelSOS = useCallback(async () => {
    if (countdownTimer.current) clearInterval(countdownTimer.current);
    if (sosCase) await api.cancelSOS(sosCase.id).catch(() => {});
    setSOSCase(null);
    setActiveTrip((prev) => prev ? { ...prev, danger: false, riskScore: 18 } : null);
  }, [sosCase]);

  const dismissConfirmed = useCallback(() => {
    if (progressTimer.current) clearInterval(progressTimer.current);
    setActiveTrip(null);
    setSOSCase(null);
  }, []);

  useEffect(() => {
    return () => {
      if (progressTimer.current) clearInterval(progressTimer.current);
      if (countdownTimer.current) clearInterval(countdownTimer.current);
    };
  }, []);

  return (
    <AppContext.Provider value={{
      lang, setLang,
      sosMode, setSosMode,
      onboarded, completeOnboarding,
      guardians, addGuardian: addGuardianFn,
      activeTrip, startTrip, endTrip,
      sosCase, countdown, triggerSOS, cancelSOS, dismissConfirmed,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
