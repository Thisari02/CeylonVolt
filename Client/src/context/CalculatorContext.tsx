import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  CalculationHistoryEntry,
  CalculatorMode,
  CalculatorStorageState,
  ElectricityBillResult,
} from '../types/billing';
import {
  CalculatorContext,
  type CalculatorContextValue,
} from './calculatorContextStore';

const STORAGE_KEY = 'ceylonvolt:calculator-history:v1';
const MAX_HISTORY_ITEMS = 12;

function isCalculatorMode(value: unknown): value is CalculatorMode {
  return value === 'quick-estimate' || value === 'meter-reading';
}

function isValidHistoryEntry(value: unknown): value is CalculationHistoryEntry {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as CalculationHistoryEntry;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.calculatedAt === 'string' &&
    Boolean(candidate.result) &&
    typeof candidate.result.totalCharge === 'number'
  );
}

function loadInitialState(): CalculatorStorageState {
  if (typeof window === 'undefined') {
    return {
      currentMode: 'quick-estimate',
      recentCalculations: [],
    };
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return {
      currentMode: 'quick-estimate',
      recentCalculations: [],
    };
  }

  try {
    const parsed = JSON.parse(raw) as Partial<CalculatorStorageState>;

    return {
      currentMode: isCalculatorMode(parsed.currentMode) ? parsed.currentMode : 'quick-estimate',
      recentCalculations: Array.isArray(parsed.recentCalculations)
        ? parsed.recentCalculations.filter(isValidHistoryEntry).slice(0, MAX_HISTORY_ITEMS)
        : [],
    };
  } catch {
    return {
      currentMode: 'quick-estimate',
      recentCalculations: [],
    };
  }
}

interface CalculatorProviderProps {
  children: ReactNode;
}

export function CalculatorProvider({ children }: CalculatorProviderProps) {
  const [initialState] = useState<CalculatorStorageState>(loadInitialState);
  const [currentMode, setCurrentMode] = useState<CalculatorMode>(initialState.currentMode);
  const [recentCalculations, setRecentCalculations] = useState<CalculationHistoryEntry[]>(
    initialState.recentCalculations,
  );

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const snapshot: CalculatorStorageState = {
      currentMode,
      recentCalculations,
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  }, [currentMode, recentCalculations]);

  const saveCalculation = useCallback((result: ElectricityBillResult) => {
    setRecentCalculations((previous) => {
      const entry: CalculationHistoryEntry = {
        id:
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `${Date.now()}`,
        calculatedAt: new Date().toISOString(),
        result,
      };

      return [entry, ...previous].slice(0, MAX_HISTORY_ITEMS);
    });
  }, []);

  const clearHistory = useCallback(() => {
    setRecentCalculations([]);
  }, []);

  const value = useMemo<CalculatorContextValue>(
    () => ({
      currentMode,
      latestCalculation: recentCalculations[0] ?? null,
      recentCalculations,
      setCurrentMode,
      saveCalculation,
      clearHistory,
    }),
    [currentMode, recentCalculations, saveCalculation, clearHistory],
  );

  return <CalculatorContext.Provider value={value}>{children}</CalculatorContext.Provider>;
}
