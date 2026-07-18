import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import PageLoadingFallback from '../components/common/PageLoadingFallback';
import AppLayout from '../components/layout/AppLayout';

const DashboardPage = lazy(() => import('../pages/Dashboard/DashboardPage'));
const CalculatorPage = lazy(() => import('../pages/Calculator/CalculatorPage'));
const HistoryPage = lazy(() => import('../pages/History/HistoryPage'));
const InsightsPage = lazy(() => import('../pages/Insights/InsightsPage'));
const AlertsPage = lazy(() => import('../pages/Alerts/AlertsPage'));
const ProfilePage = lazy(() => import('../pages/Profile/ProfilePage'));

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route
          index
          element={
            <Suspense fallback={<PageLoadingFallback />}>
              <DashboardPage />
            </Suspense>
          }
        />
        <Route
          path="calculator"
          element={
            <Suspense fallback={<PageLoadingFallback />}>
              <CalculatorPage />
            </Suspense>
          }
        />
        <Route
          path="history"
          element={
            <Suspense fallback={<PageLoadingFallback />}>
              <HistoryPage />
            </Suspense>
          }
        />
        <Route
          path="insights"
          element={
            <Suspense fallback={<PageLoadingFallback />}>
              <InsightsPage />
            </Suspense>
          }
        />
        <Route
          path="alerts"
          element={
            <Suspense fallback={<PageLoadingFallback />}>
              <AlertsPage />
            </Suspense>
          }
        />
        <Route
          path="profile"
          element={
            <Suspense fallback={<PageLoadingFallback />}>
              <ProfilePage />
            </Suspense>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRouter;
