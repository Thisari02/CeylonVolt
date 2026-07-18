function ConsumptionCard() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">Consumption Snapshot</p>
      <p className="mt-1 text-3xl font-semibold text-slate-900">412 kWh</p>
      <p className="mt-2 text-sm text-emerald-600">6.7% reduction compared to last month.</p>

      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-slate-500">Daytime</dt>
          <dd className="font-medium text-slate-900">241 kWh</dd>
        </div>
        <div>
          <dt className="text-slate-500">Night</dt>
          <dd className="font-medium text-slate-900">171 kWh</dd>
        </div>
      </dl>
    </section>
  );
}

export default ConsumptionCard;
