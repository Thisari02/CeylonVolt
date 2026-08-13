import type { CalculationHistoryEntry } from '../types/billing';

export interface LatestCalculationSummary {
  totalCharge: number;
  unitsConsumed: number;
  dailyAverage: number;
  regime: string;
  unitsUntilNextThreshold: number | null;
}

export function getLatestCalculationSummary(
  latestCalculation: CalculationHistoryEntry | null,
): LatestCalculationSummary | null {
  if (!latestCalculation) {
    return null;
  }

  return {
    totalCharge: latestCalculation.result.totalCharge,
    unitsConsumed: latestCalculation.result.unitsConsumed,
    dailyAverage: latestCalculation.result.dailyAverage,
    regime: latestCalculation.result.regime,
    unitsUntilNextThreshold: latestCalculation.result.unitsUntilNextThreshold,
  };
}
