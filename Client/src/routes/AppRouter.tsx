import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import AlertsPage from '../pages/Alerts/AlertsPage';
import CalculatorPage from '../pages/Calculator/CalculatorPage';
import DashboardPage from '../pages/Dashboard/DashboardPage';
import HistoryPage from '../pages/History/HistoryPage';
import InsightsPage from '../pages/Insights/InsightsPage';
import ProfilePage from '../pages/Profile/ProfilePage';

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="calculator" element={<CalculatorPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="insights" element={<InsightsPage />} />
        <Route path="alerts" element={<AlertsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRouter;
