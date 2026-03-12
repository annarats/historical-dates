export interface HistoricalEvent {
  year: number;
  description: string;
}

export interface TimePeriod {
  id: number;
  startYear: number;
  endYear: number;
  category: string;
  events: HistoricalEvent[];
}