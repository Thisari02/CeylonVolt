import { DOMESTIC_TARIFF_2026_MAY } from '../constants/tariffs';
import type {
  AdjustedTariffBlock,
  CalculatorMode,
  DomesticTariffRegime,
  ElectricityBillResult,
  SlabCalculationResult,
  TariffBlockDefinition,
} from '../types/billing';

const MAX_BILLING_DAYS = 365;

export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function adjustTariffLimit(limit: number, billingDays: number): number {
  return (limit * billingDays) / DOMESTIC_TARIFF_2026_MAY.baseBillingDays;
}

export function determineDomesticTariffRegime(
  unitsConsumed: number,
  billingDays: number,
): DomesticTariffRegime {
  const adjustedLowMaximum = adjustTariffLimit(
    DOMESTIC_TARIFF_2026_MAY.lowConsumption.maximumUnits,
    billingDays,
  );

  if (unitsConsumed <= adjustedLowMaximum) {
    return 'low-consumption';
  }

  const adjustedStandardMaximum = adjustTariffLimit(
    DOMESTIC_TARIFF_2026_MAY.standardConsumption.maximumUnits,
    billingDays,
  );

  if (unitsConsumed <= adjustedStandardMaximum) {
    return 'standard-consumption';
  }

  return 'high-consumption';
}

function validateUnits(unitsConsumed: number): void {
  if (!Number.isFinite(unitsConsumed)) {
    throw new Error('unitsConsumed must be a finite number.');
  }

  if (unitsConsumed < 0) {
    throw new Error('unitsConsumed must be zero or greater.');
  }
}

function validateBillingDays(billingDays: number): void {
  if (!Number.isFinite(billingDays)) {
    throw new Error('billingDays must be a finite number.');
  }

  if (!Number.isInteger(billingDays)) {
    throw new Error('billingDays must be an integer number of days.');
  }

  if (billingDays <= 0) {
    throw new Error('billingDays must be greater than zero.');
  }

  if (billingDays > MAX_BILLING_DAYS) {
    throw new Error(`billingDays must not exceed ${MAX_BILLING_DAYS}.`);
  }
}

function getAdjustedBlocks(
  blocks: TariffBlockDefinition[],
  billingDays: number,
): AdjustedTariffBlock[] {
  return blocks.map((block) => ({
    id: block.id,
    label: block.label,
    lowerLimit: adjustTariffLimit(block.lowerLimit, billingDays),
    upperLimit: block.upperLimit === null ? null : adjustTariffLimit(block.upperLimit, billingDays),
    rate: block.rate,
  }));
}

export function allocateUnitsToBlocks(
  unitsConsumed: number,
  blocks: AdjustedTariffBlock[],
): SlabCalculationResult[] {
  return blocks.map((block) => {
    const upperBound = block.upperLimit === null ? unitsConsumed : Math.min(unitsConsumed, block.upperLimit);
    const unitsCharged = Math.max(0, upperBound - block.lowerLimit);
    const rawCharge = unitsCharged * block.rate;

    return {
      blockId: block.id,
      label: block.label,
      lowerLimit: block.lowerLimit,
      upperLimit: block.upperLimit,
      unitsCharged: roundCurrency(unitsCharged),
      rate: block.rate,
      charge: roundCurrency(rawCharge),
    };
  });
}

function calculateFixedCharge(
  regime: DomesticTariffRegime,
  unitsConsumed: number,
  billingDays: number,
): number {
  if (regime === 'high-consumption') {
    return DOMESTIC_TARIFF_2026_MAY.highConsumption.fixedCharge;
  }

  const fixedChargeBands =
    regime === 'low-consumption'
      ? DOMESTIC_TARIFF_2026_MAY.lowConsumption.fixedCharges
      : DOMESTIC_TARIFF_2026_MAY.standardConsumption.fixedCharges;

  for (const fixedChargeBand of fixedChargeBands) {
    const adjustedUpperLimit = adjustTariffLimit(fixedChargeBand.upperLimit, billingDays);
    if (unitsConsumed <= adjustedUpperLimit) {
      return fixedChargeBand.amount;
    }
  }

  return fixedChargeBands[fixedChargeBands.length - 1].amount;
}

function getRegimeBlocks(regime: DomesticTariffRegime): TariffBlockDefinition[] {
  if (regime === 'low-consumption') {
    return DOMESTIC_TARIFF_2026_MAY.lowConsumption.blocks;
  }

  if (regime === 'standard-consumption') {
    return DOMESTIC_TARIFF_2026_MAY.standardConsumption.blocks;
  }

  return DOMESTIC_TARIFF_2026_MAY.highConsumption.blocks;
}

function calculateNextThreshold(
  regime: DomesticTariffRegime,
  unitsConsumed: number,
  billingDays: number,
): number | null {
  if (regime === 'high-consumption') {
    return null;
  }

  const adjustedThresholds = getAdjustedBlocks(getRegimeBlocks(regime), billingDays)
    .map((block) => block.upperLimit)
    .filter((value): value is number => value !== null);

  const threshold = adjustedThresholds.find((candidate) => unitsConsumed <= candidate);

  return threshold ?? adjustedThresholds[adjustedThresholds.length - 1] ?? null;
}

export function calculateElectricityBill(
  unitsConsumed: number,
  billingDays: number,
  mode: CalculatorMode = 'quick-estimate',
): ElectricityBillResult {
  validateUnits(unitsConsumed);
  validateBillingDays(billingDays);

  const regime = determineDomesticTariffRegime(unitsConsumed, billingDays);
  const adjustedBlocks = getAdjustedBlocks(getRegimeBlocks(regime), billingDays);
  const slabBreakdown = allocateUnitsToBlocks(unitsConsumed, adjustedBlocks);

  const energyCharge = roundCurrency(
    slabBreakdown.reduce((sum, slab) => sum + slab.unitsCharged * slab.rate, 0),
  );
  const fixedCharge = roundCurrency(calculateFixedCharge(regime, unitsConsumed, billingDays));
  const totalCharge = roundCurrency(energyCharge + fixedCharge);
  const dailyAverage = roundCurrency(unitsConsumed / billingDays);
  const nextThreshold = calculateNextThreshold(regime, unitsConsumed, billingDays);

  return Object.freeze({
    tariffVersion: DOMESTIC_TARIFF_2026_MAY.id,
    tariffEffectiveDate: DOMESTIC_TARIFF_2026_MAY.effectiveFrom,
    mode,
    regime,
    unitsConsumed: roundCurrency(unitsConsumed),
    billingDays,
    dailyAverage,
    energyCharge,
    fixedCharge,
    totalCharge,
    slabBreakdown,
    nextThreshold,
    unitsUntilNextThreshold:
      nextThreshold === null ? null : roundCurrency(Math.max(0, nextThreshold - unitsConsumed)),
  } satisfies ElectricityBillResult);
}
