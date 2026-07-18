import { useState } from 'react';
import type { BillingValidationError, ElectricityBillResult } from '../../types/billing';
import { calculateBillingDays } from '../../utils/calculateBillingDays';
import { calculateElectricityBill } from '../../utils/calculateElectricityBill';

interface QuickEstimateFormProps {
  onCalculated: (result: ElectricityBillResult) => void;
}

function QuickEstimateForm({ onCalculated }: QuickEstimateFormProps) {
  const [unitsConsumed, setUnitsConsumed] = useState('');
  const [previousDate, setPreviousDate] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [errors, setErrors] = useState<BillingValidationError[]>([]);

  const getErrorFor = (field: string) => errors.find((error) => error.field === field)?.message;

  function validate(): BillingValidationError[] {
    const nextErrors: BillingValidationError[] = [];
    const parsedUnits = Number(unitsConsumed);

    if (unitsConsumed.trim() === '') {
      nextErrors.push({
        field: 'unitsConsumed',
        code: 'REQUIRED',
        message: 'Units consumed is required.',
      });
    } else if (!Number.isFinite(parsedUnits) || parsedUnits < 0) {
      nextErrors.push({
        field: 'unitsConsumed',
        code: 'INVALID',
        message: 'Units consumed must be a zero or positive number.',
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
    setUnitsConsumed('');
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
      const parsedUnits = Number(unitsConsumed);
      const billingDays = calculateBillingDays(previousDate, currentDate);
      const result = calculateElectricityBill(parsedUnits, billingDays, 'quick-estimate');
      onCalculated(result);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Unable to calculate bill.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Quick Estimate</h2>

      <div>
        <label htmlFor="quick-units" className="text-sm font-medium text-slate-700">
          Units consumed (kWh)
        </label>
        <input
          id="quick-units"
          type="number"
          min="0"
          step="0.01"
          value={unitsConsumed}
          onChange={(event) => setUnitsConsumed(event.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />
        {getErrorFor('unitsConsumed') && (
          <p className="mt-1 text-xs text-rose-600">{getErrorFor('unitsConsumed')}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="quick-previous-date" className="text-sm font-medium text-slate-700">
            Previous reading date
          </label>
          <input
            id="quick-previous-date"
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
          <label htmlFor="quick-current-date" className="text-sm font-medium text-slate-700">
            Current reading date
          </label>
          <input
            id="quick-current-date"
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

export default QuickEstimateForm;
