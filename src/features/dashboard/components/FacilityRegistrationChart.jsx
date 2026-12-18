import React from 'react';
import { ArrowUpRight, Building2 } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function FacilityRegistrationChart({ data }) {
  return <article className="dashboard-panel secondary-analytics-card">
    <header className="dashboard-panel-header"><div><span className="dashboard-panel-icon blue"><Building2 size={16} /></span><div><h2>Facility registrations</h2><p>New listings added each month</p></div></div><span className="secondary-chart-trend"><ArrowUpRight size={13} /> 12.8%</span></header>
    <div className="secondary-chart-total"><strong>186</strong><span>registrations this month</span></div>
    <div className="secondary-area-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
      <defs><linearGradient id="facilityTrendFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#315fea" stopOpacity={.17} /><stop offset="95%" stopColor="#315fea" stopOpacity={0} /></linearGradient></defs>
      <CartesianGrid stroke="#edf1f6" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#8b98aa', fontSize: 9 }} dy={7} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#9aa5b4', fontSize: 9 }} />
      <Tooltip contentStyle={{ border: '1px solid #e6ebf2', borderRadius: 9, fontSize: 11 }} /><Area type="monotone" dataKey="facilities" name="New facilities" stroke="#315fea" strokeWidth={2} fill="url(#facilityTrendFill)" />
    </AreaChart></ResponsiveContainer></div>
  </article>;
}
