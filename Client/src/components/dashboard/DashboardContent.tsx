import { dashboardMetrics } from '../../constants/navigation';
import AIInsightCard from './AIInsightCard';
import ConsumptionCard from './ConsumptionCard';
import ConsumptionChartCard from './ConsumptionChartCard';
import EnergyScoreCard from './EnergyScoreCard';
import MonthlyBillCard from './MonthlyBillCard';
import QuickActionsCard from './QuickActionsCard';
import StatCard from './StatCard';
import TariffCard from './TariffCard';

function DashboardContent() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <StatCard key={metric.title} metric={metric} />
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
        <div className="xl:col-span-2">
          <ConsumptionChartCard />
        </div>
        <EnergyScoreCard />
        <MonthlyBillCard />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <ConsumptionCard />
        <TariffCard />
        <QuickActionsCard />
      </section>

      <AIInsightCard />
    </div>
  );
}

export default DashboardContent;
