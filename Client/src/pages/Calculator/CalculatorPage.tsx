import BillResultCard from '../../components/calculator/BillResultCard';
import CalculatorTabs from '../../components/calculator/CalculatorTabs';
import MeterReadingForm from '../../components/calculator/MeterReadingForm';
import QuickEstimateForm from '../../components/calculator/QuickEstimateForm';
import PageIntro from '../../components/common/PageIntro';
import { useCalculatorContext } from '../../context/calculatorContextStore';
import type { ElectricityBillResult } from '../../types/billing';

function CalculatorPage() {
  const {
    currentMode,
    latestCalculation,
    setCurrentMode,
    saveCalculation,
  } = useCalculatorContext();

  function handleCalculated(result: ElectricityBillResult) {
    saveCalculation(result);
  }

  return (
    <div className="space-y-4">
      <PageIntro
        title="Bill Calculator"
        subtitle="Estimate your domestic electricity bill using unit-based or meter-reading calculations."
      />

      <CalculatorTabs currentMode={currentMode} onChangeMode={setCurrentMode} />

      {currentMode === 'quick-estimate' ? (
        <QuickEstimateForm onCalculated={handleCalculated} />
      ) : (
        <MeterReadingForm onCalculated={handleCalculated} />
      )}

      {latestCalculation && <BillResultCard result={latestCalculation.result} />}
    </div>
  );
}

export default CalculatorPage;
