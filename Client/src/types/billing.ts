export type CalculatorMode = 'quick-estimate' | 'meter-reading';

export type DomesticTariffRegime =
  | 'low-consumption'
  | 'standard-consumption'
  | 'high-consumption';

export interface BillingPeriod {
  previousDate: string;
  currentDate: string;
  numberOfDays: number;
}

export interface QuickEstimateInput {
  mode: 'quick-estimate';
  unitsConsumed: number;
  previousDate: string;
  currentDate: string;
}

export interface MeterReadingInput {
  mode: 'meter-reading';
  previousReading: number;
  currentReading: number;
  previousDate: string;
  currentDate: string;
}

export type CalculatorInput = QuickEstimateInput | MeterReadingInput;

export interface TariffBlockDefinition {
  id: string;
  label: string;
  lowerLimit: number;
  upperLimit: number | null;
  rate: number;
}

export interface AdjustedTariffBlock {
  id: string;
  label: string;
  lowerLimit: number;
  upperLimit: number | null;
  rate: number;
}

export interface SlabCalculationResult {
  blockId: string;
  label: string;
  lowerLimit: number;
  upperLimit: number | null;
  unitsCharged: number;
  rate: number;
  charge: number;
}

export interface ElectricityBillResult {
  tariffVersion: string;
  tariffEffectiveDate: string;
  mode: CalculatorMode;
  regime: DomesticTariffRegime;
  unitsConsumed: number;
  billingDays: number;
  dailyAverage: number;
  energyCharge: number;
  fixedCharge: number;
  totalCharge: number;
  slabBreakdown: SlabCalculationResult[];
  nextThreshold: number | null;
  unitsUntilNextThreshold: number | null;
}

export interface BillingValidationError {
  field: string;
  code: string;
  message: string;
}

export interface CalculationHistoryEntry {
  id: string;
  calculatedAt: string;
  result: ElectricityBillResult;
}

export interface CalculatorStorageState {
  currentMode: CalculatorMode;
  recentCalculations: CalculationHistoryEntry[];
}
