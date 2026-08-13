function EnergyScoreCard() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">Energy Score</p>
      <p className="mt-1 text-3xl font-semibold text-slate-900">82 / 100</p>
      <p className="mt-2 text-sm text-emerald-600">Excellent. Better than 71% similar households.</p>

      <div className="mt-6">
        <div className="h-2 rounded-full bg-slate-100">
          <div className="h-full w-[82%] rounded-full bg-blue-600" />
        </div>
        <div className="mt-2 flex justify-between text-xs text-slate-500">
          <span>0</span>
          <span>Target 85</span>
          <span>100</span>
        </div>
      </div>
    </section>
  );
}

export default EnergyScoreCard;
