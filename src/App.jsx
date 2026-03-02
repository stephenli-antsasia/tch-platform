import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import MainLayout from './layouts/MainLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DeclarationList from './pages/tdec/DeclarationList';
import DeclarationForm from './pages/tdec/DeclarationForm';
import DeclarationDetail from './pages/tdec/DeclarationDetail';
import TDECReports from './pages/tdec/TDECReports';
import ApplicationList from './pages/hkco/ApplicationList';
import ApplicationForm from './pages/hkco/ApplicationForm';
import ApplicationDetail from './pages/hkco/ApplicationDetail';
import HKCOReports from './pages/hkco/HKCOReports';
import UserManagement from './pages/platform/UserManagement';
import PaymentManagement from './pages/platform/PaymentManagement';
import MembershipManagement from './pages/platform/MembershipManagement';
import CourierManagement from './pages/platform/CourierManagement';
import NotificationCentre from './pages/platform/NotificationCentre';
import CentralDocumentList from './pages/platform/CentralDocumentList';
import AuditTrail from './pages/platform/AuditTrail';
import FeeConfig from './pages/config/FeeConfig';
import HolidayConfig from './pages/config/HolidayConfig';
import HSCodeConfig from './pages/config/HSCodeConfig';
import BranchConfig from './pages/config/BranchConfig';
import RolePermissions from './pages/config/RolePermissions';
import AIAssistant from './pages/ai/AIAssistant';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />

        {/* TDEC Module */}
        <Route path="tdec" element={<DeclarationList />} />
        <Route path="tdec/create" element={<DeclarationForm />} />
        <Route path="tdec/:id" element={<DeclarationDetail />} />
        <Route path="tdec/reports" element={<TDECReports />} />

        {/* HKCO Module */}
        <Route path="hkco" element={<ApplicationList />} />
        <Route path="hkco/create" element={<ApplicationForm />} />
        <Route path="hkco/:id" element={<ApplicationDetail />} />
        <Route path="hkco/reports" element={<HKCOReports />} />

        {/* Platform */}
        <Route path="users" element={<UserManagement />} />
        <Route path="payments" element={<PaymentManagement />} />
        <Route path="membership" element={<MembershipManagement />} />
        <Route path="courier" element={<CourierManagement />} />
        <Route path="notifications" element={<NotificationCentre />} />
        <Route path="documents" element={<CentralDocumentList />} />
        <Route path="audit" element={<AuditTrail />} />

        {/* Configuration */}
        <Route path="config/fees" element={<FeeConfig />} />
        <Route path="config/holidays" element={<HolidayConfig />} />
        <Route path="config/hscodes" element={<HSCodeConfig />} />
        <Route path="config/branches" element={<BranchConfig />} />
        <Route path="config/roles" element={<RolePermissions />} />

        {/* AI */}
        <Route path="ai" element={<AIAssistant />} />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
