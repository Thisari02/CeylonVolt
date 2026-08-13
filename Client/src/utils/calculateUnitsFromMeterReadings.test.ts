import { describe, expect, it } from 'vitest';
import { calculateUnitsFromMeterReadings } from './calculateUnitsFromMeterReadings';

describe('calculateUnitsFromMeterReadings', () => {
  it('calculates units from decimal readings', () => {
    expect(calculateUnitsFromMeterReadings(12450.5, 12500.75)).toBe(50.25);
  });

  it('allows equal readings and returns zero', () => {
    expect(calculateUnitsFromMeterReadings(1500, 1500)).toBe(0);
  });

  it('rejects negative readings', () => {
    expect(() => calculateUnitsFromMeterReadings(-1, 100)).toThrow();
    expect(() => calculateUnitsFromMeterReadings(100, -1)).toThrow();
  });

  it('rejects current reading lower than previous reading', () => {
    expect(() => calculateUnitsFromMeterReadings(200, 199.99)).toThrow();
  });

  it('rejects NaN and Infinity values', () => {
    expect(() => calculateUnitsFromMeterReadings(Number.NaN, 200)).toThrow();
    expect(() => calculateUnitsFromMeterReadings(100, Number.POSITIVE_INFINITY)).toThrow();
  });
});
