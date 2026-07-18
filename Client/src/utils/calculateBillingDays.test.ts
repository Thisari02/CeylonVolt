import { describe, expect, it } from 'vitest';
import { calculateBillingDays } from './calculateBillingDays';

describe('calculateBillingDays', () => {
  it('calculates standard 30-day period', () => {
    expect(calculateBillingDays('2026-06-01', '2026-07-01')).toBe(30);
  });

  it('calculates non-leap-year February boundary', () => {
    expect(calculateBillingDays('2025-02-01', '2025-03-01')).toBe(28);
  });

  it('calculates leap-year date difference', () => {
    expect(calculateBillingDays('2024-02-01', '2024-03-01')).toBe(29);
  });

  it('handles month-boundary date difference', () => {
    expect(calculateBillingDays('2026-01-31', '2026-02-28')).toBe(28);
  });

  it('handles year-boundary date difference', () => {
    expect(calculateBillingDays('2025-12-15', '2026-01-14')).toBe(30);
  });

  it('rejects missing dates', () => {
    expect(() => calculateBillingDays('', '2026-07-01')).toThrow();
    expect(() => calculateBillingDays('2026-06-01', '')).toThrow();
  });

  it('rejects invalid date strings', () => {
    expect(() => calculateBillingDays('invalid-date', '2026-07-01')).toThrow();
    expect(() => calculateBillingDays('2026-06-01', 'not-a-date')).toThrow();
  });

  it('rejects equal dates', () => {
    expect(() => calculateBillingDays('2026-07-01', '2026-07-01')).toThrow();
  });

  it('rejects current date earlier than previous date', () => {
    expect(() => calculateBillingDays('2026-07-01', '2026-06-01')).toThrow();
  });

  it('enforces maximum billing period', () => {
    expect(() => calculateBillingDays('2025-01-01', '2026-06-01', 365)).toThrow();
  });
});
