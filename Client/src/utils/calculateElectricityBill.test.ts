import { describe, expect, it } from 'vitest';
import {
  calculateElectricityBill,
  determineDomesticTariffRegime,
  roundCurrency,
} from './calculateElectricityBill';

describe('calculateElectricityBill - 30 day confirmed values', () => {
  const baseDays = 30;

  const testCases: Array<{ units: number; expectedTotal: number }> = [
    { units: 0, expectedTotal: 80 },
    { units: 30, expectedTotal: 230 },
    { units: 45, expectedTotal: 495 },
    { units: 60, expectedTotal: 630 },
    { units: 61, expectedTotal: 1260 },
    { units: 90, expectedTotal: 1840 },
    { units: 91, expectedTotal: 2468 },
    { units: 100, expectedTotal: 2720 },
    { units: 120, expectedTotal: 3280 },
    { units: 121, expectedTotal: 3824 },
    { units: 150, expectedTotal: 5100 },
    { units: 180, expectedTotal: 6420 },
    { units: 181, expectedTotal: 8450 },
    { units: 210, expectedTotal: 11350 },
    { units: 240, expectedTotal: 14350 },
    { units: 300, expectedTotal: 20350 },
    { units: 500.25, expectedTotal: 40375 },
    { units: 1000, expectedTotal: 90350 },
  ];

  it.each(testCases)('returns expected total for $units units', ({ units, expectedTotal }) => {
    const result = calculateElectricityBill(units, baseDays);
    expect(result.totalCharge).toBe(expectedTotal);
  });
});

describe('calculateElectricityBill - prorated confirmed values', () => {
  it.each([
    { units: 30, days: 35, total: 230 },
    { units: 35, days: 35, total: 255 },
    { units: 70, days: 35, total: 700 },
    { units: 71, days: 35, total: 1400 },
    { units: 105, days: 35, total: 2080 },
    { units: 210, days: 35, total: 7240 },
    { units: 211, days: 35, total: 9425 },
  ])('matches 35-day expected bill for $units units', ({ units, days, total }) => {
    expect(calculateElectricityBill(units, days).totalCharge).toBe(total);
  });

  it.each([
    { units: 28, days: 28, total: 220 },
    { units: 56, days: 28, total: 602 },
    { units: 57, days: 28, total: 1204 },
    { units: 168, days: 28, total: 6092 },
    { units: 169, days: 28, total: 8060 },
  ])('matches 28-day expected bill for $units units', ({ units, days, total }) => {
    expect(calculateElectricityBill(units, days).totalCharge).toBe(total);
  });
});

describe('calculateElectricityBill - regime transitions and boundaries', () => {
  it('uses low regime at and below adjusted 60 threshold', () => {
    expect(determineDomesticTariffRegime(59.99, 30)).toBe('low-consumption');
    expect(determineDomesticTariffRegime(60, 30)).toBe('low-consumption');
  });

  it('uses standard regime immediately above adjusted 60 threshold', () => {
    expect(determineDomesticTariffRegime(60.01, 30)).toBe('standard-consumption');
  });

  it('uses high regime immediately above adjusted 180 threshold', () => {
    expect(determineDomesticTariffRegime(180.01, 30)).toBe('high-consumption');
  });

  it('covers discontinuity edges around 30/60/90/120/180', () => {
    const thresholds = [30, 60, 90, 120, 180] as const;

    for (const threshold of thresholds) {
      const below = calculateElectricityBill(threshold - 0.01, 30);
      const at = calculateElectricityBill(threshold, 30);
      const above = calculateElectricityBill(threshold + 0.01, 30);

      expect(roundCurrency(below.totalCharge)).toBeLessThanOrEqual(roundCurrency(at.totalCharge));
      expect(roundCurrency(at.totalCharge)).toBeLessThanOrEqual(roundCurrency(above.totalCharge));
    }
  });

  it('returns null threshold in highest category', () => {
    const result = calculateElectricityBill(300, 30);
    expect(result.regime).toBe('high-consumption');
    expect(result.nextThreshold).toBeNull();
    expect(result.unitsUntilNextThreshold).toBeNull();
  });
});

describe('calculateElectricityBill - validation', () => {
  it('rejects negative units', () => {
    expect(() => calculateElectricityBill(-1, 30)).toThrow();
  });

  it('rejects NaN units', () => {
    expect(() => calculateElectricityBill(Number.NaN, 30)).toThrow();
  });

  it('rejects infinite units', () => {
    expect(() => calculateElectricityBill(Number.POSITIVE_INFINITY, 30)).toThrow();
  });

  it('rejects zero billing days', () => {
    expect(() => calculateElectricityBill(100, 0)).toThrow();
  });

  it('rejects negative billing days', () => {
    expect(() => calculateElectricityBill(100, -1)).toThrow();
  });

  it('rejects non-finite billing days', () => {
    expect(() => calculateElectricityBill(100, Number.NaN)).toThrow();
    expect(() => calculateElectricityBill(100, Number.POSITIVE_INFINITY)).toThrow();
  });

  it('rejects fractional billing-day values', () => {
    expect(() => calculateElectricityBill(100, 30.5)).toThrow();
  });

  it('accepts extremely high but valid consumption', () => {
    const result = calculateElectricityBill(250000.75, 30);
    expect(result.totalCharge).toBeGreaterThan(0);
    expect(result.regime).toBe('high-consumption');
  });

  it('supports zero consumption with fixed charge', () => {
    const result = calculateElectricityBill(0, 30);
    expect(result.totalCharge).toBe(80);
    expect(result.energyCharge).toBe(0);
    expect(result.fixedCharge).toBe(80);
  });
});
