function TariffCard() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">Active Tariff Tier</p>
      <p className="mt-1 text-3xl font-semibold text-slate-900">Tier 3</p>
      <p className="mt-2 text-sm text-slate-500">Current bracket 301-600 units for domestic usage.</p>

      <div className="mt-5 rounded-xl bg-blue-50 p-3 text-xs text-blue-700">
        Limit remaining before next tier: 188 kWh.
      </div>
    </section>
  );
}

export default TariffCard;
