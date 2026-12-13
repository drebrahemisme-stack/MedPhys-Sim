import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '../lib/constants';
import { PageWrapper } from '../components/layout/PageWrapper';
import { ProtectedRoute, RoleGuard } from '../components/guards/AuthGuards';

import Home from '../pages/Home';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import Waiting from '../pages/auth/Waiting';
import AdminDashboard from '../pages/admin/AdminDashboard';
import DemoRoom from '../pages/demo/DemoRoom';
import CTRoom from '../pages/devices/CTRoom';
import AlignmentRoom from '../pages/devices/AlignmentRoom';

export function AppRoutes() {
  return (
    <Routes>
      {/* Auth Routes (بدون قائمة جانبية) */}
      <Route path={ROUTES.LOGIN} element={
        <div className="min-h-screen bg-bg text-text flex flex-col">
          <Login />
        </div>
      } />
      <Route path={ROUTES.REGISTER} element={
        <div className="min-h-screen bg-bg text-text flex flex-col">
          <Register />
        </div>
      } />
      <Route path={ROUTES.WAITING} element={
        <div className="min-h-screen bg-bg text-text flex flex-col">
          <Waiting />
        </div>
      } />

      {/* Main App Routes (مع القائمة الجانبية والهيدر) */}
      <Route path={ROUTES.HOME} element={<PageWrapper><Home /></PageWrapper>} />

      {/* Protected Routes (تتطلب تسجيل دخول) */}
      <Route element={<ProtectedRoute />}>
        {/* CT Routes */}
        <Route path="/devices/ct" element={<PageWrapper><CTRoom /></PageWrapper>} />
        <Route path="/devices/ct/alignment" element={<PageWrapper><AlignmentRoom /></PageWrapper>} />

        {/* Demo Route */}
        <Route path={ROUTES.DEMO} element={<PageWrapper><DemoRoom /></PageWrapper>} />

        {/* Admin Routes */}
        <Route element={<RoleGuard allowedRoles={['admin']} />}>
          <Route path={ROUTES.ADMIN} element={<PageWrapper><AdminDashboard /></PageWrapper>} />
        </Route>
      </Route>

      {/* Redirect لأي مسار غير معروف */}
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
}
