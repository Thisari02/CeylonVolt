import type { ElectricityBillResult } from '../../types/billing';
import SlabBreakdownTable from './SlabBreakdownTable';
import TariffSummary from './TariffSummary';

interface BillResultCardProps {
  result: ElectricityBillResult;
}

function BillResultCard({ result }: BillResultCardProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Bill Estimate Result</h2>
        <p className="text-sm text-slate-500">Detailed slab-by-slab calculation based on selected billing period.</p>
      </div>

      <TariffSummary result={result} />

      <div>
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-600">Slab Breakdown</h3>
        <SlabBreakdownTable slabs={result.slabBreakdown} />
      </div>

      <div className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
        This is an estimate based on the selected domestic tariff and billing period. The final utility bill may include adjustments or other authorised charges.
      </div>
    </section>
  );
}

export default BillResultCard;
