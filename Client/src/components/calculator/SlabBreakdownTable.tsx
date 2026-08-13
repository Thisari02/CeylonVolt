import type { SlabCalculationResult } from '../../types/billing';
import { formatCurrency, formatNumber } from '../../utils/formatters';

interface SlabBreakdownTableProps {
  slabs: SlabCalculationResult[];
}

function SlabBreakdownTable({ slabs }: SlabBreakdownTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-3 py-2 font-medium">Block</th>
            <th className="px-3 py-2 font-medium">Adjusted Range</th>
            <th className="px-3 py-2 font-medium">Units Charged</th>
            <th className="px-3 py-2 font-medium">Rate</th>
            <th className="px-3 py-2 font-medium">Charge</th>
          </tr>
        </thead>
        <tbody>
          {slabs.map((slab) => (
            <tr key={slab.blockId} className="border-t border-slate-200 text-slate-700">
              <td className="px-3 py-2">{slab.label}</td>
              <td className="px-3 py-2">
                {formatNumber(slab.lowerLimit)} -{' '}
                {slab.upperLimit === null ? 'Above' : formatNumber(slab.upperLimit)}
              </td>
              <td className="px-3 py-2">{formatNumber(slab.unitsCharged)}</td>
              <td className="px-3 py-2">{formatCurrency(slab.rate)} / kWh</td>
              <td className="px-3 py-2 font-medium">{formatCurrency(slab.charge)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SlabBreakdownTable;
