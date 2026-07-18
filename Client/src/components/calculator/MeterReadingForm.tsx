import { useMemo, useState } from 'react';
import type { BillingValidationError, ElectricityBillResult } from '../../types/billing';
import { calculateBillingDays } from '../../utils/calculateBillingDays';
import { calculateElectricityBill } from '../../utils/calculateElectricityBill';
import { calculateUnitsFromMeterReadings } from '../../utils/calculateUnitsFromMeterReadings';
import { formatNumber } from '../../utils/formatters';

interface MeterReadingFormProps {
  onCalculated: (result: ElectricityBillResult) => void;
}

interface LiveSummary {
  units: number;
  billingDays: number;
}

function MeterReadingForm({ onCalculated }: MeterReadingFormProps) {
  const [previousReading, setPreviousReading] = useState('');
  const [currentReading, setCurrentReading] = useState('');
  const [previousDate, setPreviousDate] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [errors, setErrors] = useState<BillingValidationError[]>([]);
  const [formError, setFormError] = useState<string | null>(null);

  const getErrorFor = (field: string) => errors.find((error) => error.field === field)?.message;

  const liveSummary = useMemo<LiveSummary | null>(() => {
    if (!previousReading || !currentReading || !previousDate || !currentDate) {
      return null;
    }

    try {
      const units = calculateUnitsFromMeterReadings(Number(previousReading), Number(currentReading));
      const billingDays = calculateBillingDays(previousDate, currentDate);

      return {
        units,
        billingDays,
      };
    } catch {
      return null;
    }
  }, [previousReading, currentReading, previousDate, currentDate]);

  function validate(): BillingValidationError[] {
    const nextErrors: BillingValidationError[] = [];

    const previous = Number(previousReading);
    const current = Number(currentReading);

    if (previousReading.trim() === '') {
      nextErrors.push({
        field: 'previousReading',
        code: 'REQUIRED',
        message: 'Previous meter reading is required.',
      });
    } else if (!Number.isFinite(previous) || previous < 0) {
      nextErrors.push({
        field: 'previousReading',
        code: 'INVALID',
        message: 'Previous meter reading must be zero or greater.',
      });
    }

    if (currentReading.trim() === '') {
      nextErrors.push({
        field: 'currentReading',
        code: 'REQUIRED',
        message: 'Current meter reading is required.',
      });
    } else if (!Number.isFinite(current) || current < 0) {
      nextErrors.push({
        field: 'currentReading',
        code: 'INVALID',
        message: 'Current meter reading must be zero or greater.',
      });
    }

    if (Number.isFinite(previous) && Number.isFinite(current) && current < previous) {
      nextErrors.push({
        field: 'currentReading',
        code: 'INVALID_RANGE',
        message: 'Current reading must not be less than previous reading.',
      });
    }

    if (!previousDate) {
      nextErrors.push({
        field: 'previousDate',
        code: 'REQUIRED',
        message: 'Previous reading date is required.',
      });
    }

    if (!currentDate) {
      nextErrors.push({
        field: 'currentDate',
        code: 'REQUIRED',
        message: 'Current reading date is required.',
      });
    }

    if (previousDate && currentDate) {
      try {
        calculateBillingDays(previousDate, currentDate);
      } catch (error) {
        nextErrors.push({
          field: 'currentDate',
          code: 'INVALID_RANGE',
          message: error instanceof Error ? error.message : 'Invalid billing period.',
        });
      }
    }

    return nextErrors;
  }

  function clearForm() {
    setPreviousReading('');
    setCurrentReading('');
    setPreviousDate('');
    setCurrentDate('');
    setErrors([]);
    setFormError(null);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const nextErrors = validate();
    setErrors(nextErrors);

    if (nextErrors.length > 0) {
      return;
    }

    try {
      const units = calculateUnitsFromMeterReadings(Number(previousReading), Number(currentReading));
      const billingDays = calculateBillingDays(previousDate, currentDate);
      const result = calculateElectricityBill(units, billingDays, 'meter-reading');
      onCalculated(result);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Unable to calculate bill.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Meter Reading</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="meter-previous-reading" className="text-sm font-medium text-slate-700">
            Previous meter reading
          </label>
          <input
            id="meter-previous-reading"
            type="number"
            min="0"
            step="0.01"
            value={previousReading}
            onChange={(event) => setPreviousReading(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          {getErrorFor('previousReading') && (
            <p className="mt-1 text-xs text-rose-600">{getErrorFor('previousReading')}</p>
          )}
        </div>

        <div>
          <label htmlFor="meter-current-reading" className="text-sm font-medium text-slate-700">
            Current meter reading
          </label>
          <input
            id="meter-current-reading"
            type="number"
            min="0"
            step="0.01"
            value={currentReading}
            onChange={(event) => setCurrentReading(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          {getErrorFor('currentReading') && (
            <p className="mt-1 text-xs text-rose-600">{getErrorFor('currentReading')}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="meter-previous-date" className="text-sm font-medium text-slate-700">
            Previous reading date
          </label>
          <input
            id="meter-previous-date"
            type="date"
            value={previousDate}
            onChange={(event) => setPreviousDate(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          {getErrorFor('previousDate') && (
            <p className="mt-1 text-xs text-rose-600">{getErrorFor('previousDate')}</p>
          )}
        </div>

        <div>
          <label htmlFor="meter-current-date" className="text-sm font-medium text-slate-700">
            Current reading date
          </label>
          <input
            id="meter-current-date"
            type="date"
            value={currentDate}
            onChange={(event) => setCurrentDate(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          {getErrorFor('currentDate') && (
            <p className="mt-1 text-xs text-rose-600">{getErrorFor('currentDate')}</p>
          )}
        </div>
      </div>

      {liveSummary && (
        <div className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
          <p>Estimated consumption: {formatNumber(liveSummary.units)} kWh</p>
          <p>Billing period: {liveSummary.billingDays} days</p>
        </div>
      )}

      {formError && <p className="text-sm text-rose-600">{formError}</p>}

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Calculate Bill
        </button>
        <button
          type="button"
          onClick={clearForm}
          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Clear
        </button>
      </div>
    </form>
  );
}

export default MeterReadingForm;
