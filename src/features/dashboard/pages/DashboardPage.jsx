import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ArrowDownRight, ArrowUpRight, Building2, CalendarDays, ChevronDown, Clock3, Plus, Sparkles, Users, UserRound } from 'lucide-react';
import { Button, Menu, MenuItem } from '@mui/material';
import { useSelector } from 'react-redux';
import CustomerGrowthChart from '../components/CustomerGrowthChart';
import FacilityCategoryChart from '../components/FacilityCategoryChart';
import RecentFacilitiesTable from '../components/RecentFacilitiesTable';
import PendingApprovals from '../components/PendingApprovals';
import FacilityRegistrationChart from '../components/FacilityRegistrationChart';
import SubscriptionDistributionChart from '../components/SubscriptionDistributionChart';
import RecentActivityFeed from '../components/RecentActivityFeed';
import { facilities } from '../../../utils/mockData';
import { categories, monthly, weekly, subscriptionMix, recentActivities } from '../data/dashboardData';

const rangeNames = ['Last 7 days', 'Last 30 days', 'Last 90 days', 'Last 12 months'];
function formatRange(name, date) {
  const end = new Date(date);
  const start = new Date(date);
  if (name === 'Last 7 days') start.setDate(start.getDate() - 6);
  else if (name === 'Last 30 days') start.setDate(start.getDate() - 29);
  else if (name === 'Last 90 days') start.setDate(start.getDate() - 89);
  else start.setFullYear(start.getFullYear() - 1);
  const fmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' });
  const yearFmt = new Intl.DateTimeFormat('en-IN', { month: 'short', year: 'numeric' });
  return name === 'Last 12 months' ? `${yearFmt.format(start)} – ${yearFmt.format(end)}` : `${fmt.format(start)} – ${fmt.format(end)}`;
}

function greetingForHour(hour) {
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function StatCard({ title, value, change, icon: Icon, tone = 'blue', note = 'vs previous period', compact = false }) {
  const negative = change.startsWith('-');
  return <article className={`dashboard-stat-card${compact ? ' compact' : ''}`}>
    <div className="dashboard-stat-top"><span>{title}</span><span className={`dashboard-stat-icon ${tone}`}><Icon size={18} strokeWidth={1.8} /></span></div>
    <strong className="dashboard-stat-value">{value}</strong>
    <div className="dashboard-stat-foot"><span className={negative ? 'metric-down' : 'metric-up'}>{negative ? <ArrowDownRight size={13} /> : <ArrowUpRight size={13} />}{change}</span><span>{note}</span></div>
  </article>;
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [range, setRange] = useState('Last 12 months');
  const [rangeAnchor, setRangeAnchor] = useState(null);
  const [period, setPeriod] = useState('12 months');
  const today = new Date();
  const adminName = user?.name || 'Alex Morgan';
  const firstName = adminName.trim().split(/\s+/)[0];
  const currentDate = new Intl.DateTimeFormat('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(today);
  const chartData = useMemo(() => period === '7 days' ? weekly : period === '6 months' ? monthly.slice(-6) : period === '30 days' ? monthly.slice(-2) : monthly, [period]);
  const customersTotal = range === 'Last 7 days' ? '186' : range === 'Last 30 days' ? '1,248' : range === 'Last 90 days' ? '3,612' : '18,429';
  const recentFacilities = [...facilities].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  const pendingFacilities = facilities.filter((facility) => facility.status === 'Pending');

  return <div className="dashboard-page">
    <section className="dashboard-welcome">
      <div><div className="dashboard-kicker"><span className="live-indicator" /> SUSU PLATFORM OVERVIEW</div><h1>{greetingForHour(today.getHours())}, {firstName}<span>.</span></h1><p>Here’s the latest across your facility network.</p></div>
      <div className="dashboard-welcome-actions">
        <div className="dashboard-date-label"><CalendarDays size={15} /> {currentDate}</div>
        <Button className="dashboard-range-button" variant="outlined" startIcon={<CalendarDays size={15} />} endIcon={<ChevronDown size={15} />} onClick={(event) => setRangeAnchor(event.currentTarget)}>{formatRange(range, today)}</Button>
        <Menu anchorEl={rangeAnchor} open={Boolean(rangeAnchor)} onClose={() => setRangeAnchor(null)}>{rangeNames.map((name) => <MenuItem key={name} selected={name === range} onClick={() => { setRange(name); setPeriod(name === 'Last 7 days' ? '7 days' : name === 'Last 30 days' ? '30 days' : name === 'Last 90 days' ? '6 months' : '12 months'); setRangeAnchor(null); }}>{name}<span className="range-menu-date">{formatRange(name, today)}</span></MenuItem>)}</Menu>
        <Button className="dashboard-add-button" variant="contained" startIcon={<Plus size={17} />} onClick={() => navigate('/facilities')}>Add facility</Button>
      </div>
    </section>

    <section className="dashboard-primary-kpis" aria-label="Core platform statistics">
      <StatCard title="Total facilities" value="2,846" change="12.8%" icon={Building2} />
      <StatCard title="Total customers" value="18,429" change="8.2%" icon={Users} tone="violet" />
      <StatCard title="Facility owners" value="1,204" change="6.4%" icon={UserRound} tone="teal" />
      <StatCard title="Active subscriptions" value="6,782" change="14.2%" icon={Activity} tone="amber" />
    </section>
    <section className="dashboard-secondary-kpis" aria-label="Customer segments and review queue">
      <span className="dashboard-secondary-label">AUDIENCE & OPERATIONS</span>
      <StatCard title="Free customers" value="11,647" change="5.1%" icon={Users} tone="slate" compact />
      <StatCard title="Paid customers" value="6,782" change="14.2%" icon={Sparkles} tone="green" compact />
      <StatCard title="Pending approvals" value="24" change="4 new" icon={Clock3} tone="orange" note="awaiting review" compact />
    </section>

    <section className="dashboard-analytics-grid" aria-label="Platform analytics">
      <CustomerGrowthChart data={chartData} period={period} setPeriod={(nextPeriod) => { setPeriod(nextPeriod); if (nextPeriod === '7 days') setRange('Last 7 days'); else if (nextPeriod === '30 days') setRange('Last 30 days'); else if (nextPeriod === '6 months') setRange('Last 90 days'); else setRange('Last 12 months'); }} total={customersTotal} range={range} />
      <FacilityCategoryChart categories={categories} total="2,846" />
    </section>

    <section className="dashboard-lower-grid" aria-label="Facility activity">
      <RecentFacilitiesTable facilities={recentFacilities} onViewAll={() => navigate('/facilities')} onOpen={(facility) => navigate('/facilities', { state: { facilityId: facility.id } })} onReview={(facility) => navigate('/requests', { state: { facilityId: facility.id } })} />
      <PendingApprovals facilities={pendingFacilities} total={24} onOpen={(facility) => navigate('/requests', { state: { facilityId: facility.id } })} onViewAll={() => navigate('/requests')} />
    </section>
    <section className="dashboard-extra-analytics" aria-label="Additional platform analytics">
      <FacilityRegistrationChart data={monthly.slice(-7)} />
      <SubscriptionDistributionChart data={subscriptionMix} total="6,782" />
    </section>
    <RecentActivityFeed activities={recentActivities} onViewAll={() => navigate('/reports')} />
    <div className="dashboard-data-note"><span /> Dashboard metrics are sample data for preview purposes.</div>
  </div>;
}
