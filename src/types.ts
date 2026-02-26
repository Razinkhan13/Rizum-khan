export interface Hive {
  id: string;
  name: string;
  status: 'optimal' | 'pest-alert' | 'monitor';
  temp: number;
  weight: number;
  humidity: number;
  lastInspection: string;
}

export interface Queen {
  name: string;
  marker: string;
  ageMonths: number;
  broodHealth: number;
  layingRate: string;
  lastSighting: string;
}

export interface Alert {
  id: string;
  type: 'high' | 'mid' | 'low';
  title: string;
  description: string;
  timestamp: string;
  icon: string;
}

export interface Task {
  id: string;
  date: string;
  month: string;
  day: string;
  title: string;
  target: string;
  priority?: 'urgent' | 'normal';
}
