interface PageIntroProps {
  title: string;
  subtitle: string;
}

function PageIntro({ title, subtitle }: PageIntroProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
      <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
    </section>
  );
}

export default PageIntro;
