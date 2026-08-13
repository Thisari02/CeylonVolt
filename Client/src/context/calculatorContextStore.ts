import { createContext, useContext } from 'react';
import type {
  CalculationHistoryEntry,
  CalculatorMode,
  ElectricityBillResult,
} from '../types/billing';

export interface CalculatorContextValue {
  currentMode: CalculatorMode;
  latestCalculation: CalculationHistoryEntry | null;
  recentCalculations: CalculationHistoryEntry[];
  setCurrentMode: (mode: CalculatorMode) => void;
  saveCalculation: (result: ElectricityBillResult) => void;
  clearHistory: () => void;
}

export const CalculatorContext = createContext<CalculatorContextValue | undefined>(undefined);

export function useCalculatorContext(): CalculatorContextValue {
  const contextValue = useContext(CalculatorContext);
  if (!contextValue) {
    throw new Error('useCalculatorContext must be used within CalculatorProvider.');
  }

  return contextValue;
}
