const DAY_IN_MS = 24 * 60 * 60 * 1000;
const DEFAULT_MAX_BILLING_DAYS = 365;

function normalizeToUtcMidnight(dateInput: string): number | null {
  const parsedDate = new Date(dateInput);
  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return Date.UTC(
    parsedDate.getUTCFullYear(),
    parsedDate.getUTCMonth(),
    parsedDate.getUTCDate(),
  );
}

export function calculateBillingDays(
  previousDate: string,
  currentDate: string,
  maximumBillingDays = DEFAULT_MAX_BILLING_DAYS,
): number {
  if (!previousDate || !currentDate) {
    throw new Error('Both previousDate and currentDate are required.');
  }

  if (!Number.isInteger(maximumBillingDays) || maximumBillingDays <= 0) {
    throw new Error('maximumBillingDays must be a positive integer.');
  }

  const previousUtc = normalizeToUtcMidnight(previousDate);
  const currentUtc = normalizeToUtcMidnight(currentDate);

  if (previousUtc === null || currentUtc === null) {
    throw new Error('Invalid date value provided.');
  }

  const differenceInDays = (currentUtc - previousUtc) / DAY_IN_MS;

  if (differenceInDays <= 0) {
    throw new Error('currentDate must be later than previousDate.');
  }

  if (differenceInDays > maximumBillingDays) {
    throw new Error(`Billing period must not exceed ${maximumBillingDays} days.`);
  }

  return differenceInDays;
}
