export interface DashboardMetric {
  title: string;
  value: string;
  trend: string;
  positive: boolean;
}

export interface ConsumptionPoint {
  month: string;
  units: number;
}
