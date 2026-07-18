function MonthlyBillCard() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">Monthly Bill Forecast</p>
      <p className="mt-1 text-3xl font-semibold text-slate-900">LKR 9,750</p>
      <p className="mt-2 text-sm text-slate-500">
        Predicted with 92% confidence based on your current pattern.
      </p>

      <div className="mt-5 rounded-xl bg-amber-50 p-3 text-xs text-amber-700">
        Peak-hour usage is trending higher. Shift heavy appliances to off-peak slots.
      </div>
    </section>
  );
}

export default MonthlyBillCard;
