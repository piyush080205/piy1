// Stub API — placeholder functions for real backend integration.
// Replace each body with real network calls when wiring to the backend.

import type { Guardian, SOSCase, Trip, Hotspot } from '../types';

const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

// ── Guardians ────────────────────────────────────────────────
export async function fetchGuardians(): Promise<Guardian[]> {
  await delay(200);
  return [
    { id: '1', name: 'Ramesh Sharma',  phone: '+91 98XXX 1208', relation: 'Father', primary: true },
    { id: '2', name: 'Anjali Sharma',  phone: '+91 90XXX 4419', relation: 'Sister', primary: false },
    { id: '3', name: 'Meera Iyer',     phone: '+91 99XXX 0027', relation: 'Friend',  primary: false },
  ];
}

export async function addGuardian(g: Omit<Guardian, 'id'>): Promise<Guardian> {
  await delay(300);
  return { ...g, id: Math.random().toString(36).slice(2) };
}

export async function removeGuardian(_id: string): Promise<void> {
  await delay(200);
}

// ── Trip ─────────────────────────────────────────────────────
export async function startTrip(params: { destination: string; origin: string }): Promise<string> {
  await delay(500);
  return `TRIP-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

export async function endTrip(_tripId: string): Promise<void> {
  await delay(300);
}

// ── SOS ──────────────────────────────────────────────────────
export async function triggerSOS(params: {
  tripId: string;
  reason?: 'motion' | 'deviation' | 'manual';
}): Promise<SOSCase> {
  await delay(600);
  const id = `SOS-${Math.random().toString(16).slice(2, 8).toUpperCase()}`;
  return {
    id,
    triggeredAt: new Date(),
    location:    'Near Sakinaka Junction',
    guardiansSMSSent: true,
    guardianCount: 3,
    liveLink: `guardian.nirbhay.in/${id}`,
  };
}

export async function cancelSOS(_caseId: string): Promise<void> {
  await delay(300);
}

export async function acknowledgeCase(_caseId: string, _guardianId: string): Promise<void> {
  await delay(200);
}

// ── History ───────────────────────────────────────────────────
export async function fetchTripHistory(): Promise<Trip[]> {
  await delay(400);
  return [
    { id: 'T1', date: 'Today, 21:08',   from: 'BKC',           to: 'Home · Andheri E', duration: '34m',     riskLevel: 'LOW',  distance: 12.3,  sosFired: false, deviated: false },
    { id: 'T2', date: 'Today, 09:42',   from: 'Home',          to: 'BKC office',        duration: '46m',     riskLevel: 'LOW',  distance: 12.1,  sosFired: false, deviated: false },
    { id: 'T3', date: 'Tue, 22:18',     from: 'Phoenix Mall',  to: 'Home',              duration: '28m',     riskLevel: 'MED',  distance: 8.7,   sosFired: false, deviated: true  },
    { id: 'T4', date: 'Mon, 21:34',     from: 'Powai Lake',    to: 'Home',              duration: '52m',     riskLevel: 'HIGH', distance: 14.4,  sosFired: true,  deviated: true  },
    { id: 'T5', date: 'Sun, 11:00',     from: 'Home',          to: 'Pune (train)',       duration: '3h 12m', riskLevel: 'LOW',  distance: 149.0, sosFired: false, deviated: false },
  ];
}

// ── Hotspots ──────────────────────────────────────────────────
export async function fetchHotspots(): Promise<Hotspot[]> {
  await delay(300);
  return [
    { id: 'H1', name: 'Sakinaka Junction',  riskScore: 72, lat: 19.099, lng: 72.889, radius: 220, peakHours: '21:00–23:00', incidents12m: 38, tier: 2 },
    { id: 'H2', name: 'Marol Naka',         riskScore: 58, lat: 19.117, lng: 72.882, radius: 180, peakHours: '20:00–22:00', incidents12m: 24, tier: 2 },
    { id: 'H3', name: 'JB Nagar',           riskScore: 41, lat: 19.107, lng: 72.869, radius: 150, peakHours: '19:00–21:00', incidents12m: 15, tier: 3 },
  ];
}
