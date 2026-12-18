import React, { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import Dashboard from '../../features/dashboard/pages/DashboardPage';
import FacilitiesPage from '../../features/facilities/pages/FacilitiesPage';
import CustomersPage from '../../features/customers/pages/CustomersPage';
import OwnersPage from '../../features/owners/pages/OwnersPage';
import SubscriptionsPage from '../../features/subscriptions/pages/SubscriptionsPage';
import FeedbackPage from '../../features/feedback/pages/FeedbackPage';
import RequestsPage from '../../features/requests/pages/RequestsPage';
import NotificationsPage from '../../features/notifications/pages/NotificationsPage';
import ReportsPage from '../../features/reports/pages/ReportsPage';
import SettingsPage from '../../features/settings/pages/SettingsPage';

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return <div className="app-shell">
    <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    <main className={`main-area${collapsed ? ' sidebar-collapsed' : ''}`}>
      <Header onOpenNavigation={() => setMobileOpen(true)} />
      <div className="page-body">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/owners" element={<OwnersPage />} />
          <Route path="/subscriptions" element={<SubscriptionsPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/requests" element={<RequestsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<section className="panel" role="status"><h2>Page not found</h2><p>The page you requested does not exist.</p><Link to="/">Return to dashboard</Link></section>} />
        </Routes>
      </div>
    </main>
  </div>;
}
