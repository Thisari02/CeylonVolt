export function calculateUnitsFromMeterReadings(
  previousReading: number,
  currentReading: number,
): number {
  if (!Number.isFinite(previousReading) || !Number.isFinite(currentReading)) {
    throw new Error('Meter readings must be finite numbers.');
  }

  if (previousReading < 0 || currentReading < 0) {
    throw new Error('Meter readings must be zero or greater.');
  }

  if (currentReading < previousReading) {
    throw new Error('Current reading must not be less than previous reading.');
  }

  return currentReading - previousReading;
}
