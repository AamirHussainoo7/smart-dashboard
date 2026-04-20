export enum IntelType {
  OSINT = 'OSINT',
  HUMINT = 'HUMINT',
  IMINT = 'IMINT'
}

export interface IntelligenceLocation {
  lat: number;
  lng: number;
}

export interface IIntelligenceBase {
  type: IntelType;
  title: string;
  description: string;
  location: IntelligenceLocation;
  imageUrl?: string;
  source: string;
  timestamp: Date | string;
}
