export interface Guardian {
  id: string;
  name: string;
  phone: string;
  relation: string;
  primary: boolean;
}

export interface Trip {
  id: string;
  date: string;
  from: string;
  to: string;
  duration: string;
  riskLevel: 'LOW' | 'MED' | 'HIGH';
  distance: number;
  sosFired: boolean;
  deviated: boolean;
}

export interface SOSCase {
  id: string;
  triggeredAt: Date;
  location: string;
  guardiansSMSSent: boolean;
  guardianCount: number;
  liveLink: string;
}

export interface Hotspot {
  id: string;
  name: string;
  riskScore: number;
  lat: number;
  lng: number;
  radius: number;
  peakHours: string;
  incidents12m: number;
  tier: number;
}

export type Language = 'en' | 'hi' | 'mr' | 'ta';
export type SOSMode = 'covert' | 'alarm' | 'choose';
