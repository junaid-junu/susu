import React from 'react';
import { ArrowUpRight, ChevronDown, Users } from 'lucide-react';
import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function CustomerGrowthChart({ data, period, setPeriod, total, range }) {
  return <article className="dashboard-panel growth-panel">
    <header className="dashboard-panel-header">
      <div><span className="dashboard-panel-icon blue"><Users size={16} /></span><div><h2>Customer growth</h2><p>New customer registrations over time</p></div></div>
      <label className="dashboard-select-wrap"><span className="sr-only">Chart time period</span><select value={period} onChange={(event) => setPeriod(event.target.value)}><option>12 months</option><option>6 months</option><option>30 days</option><option>7 days</option></select><ChevronDown size={14} /></label>
    </header>
    <div className="growth-metric"><strong>{total}</strong><span className="metric-up"><ArrowUpRight size={14} /> 8.2%</span><small>during {range.toLowerCase()}</small></div>
    <div className="dashboard-line-chart"><ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 14, right: 14, bottom: 0, left: -16 }}>
        <CartesianGrid stroke="#edf1f6" vertical={false} />
        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#8895a8', fontSize: 11 }} dy={10} />
        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9aa5b4', fontSize: 10 }} tickFormatter={(value) => value >= 1000 ? `${value / 1000}k` : value} />
        <Tooltip contentStyle={{ border: '1px solid #e6ebf2', borderRadius: 10, boxShadow: '0 8px 24px #16243a12', fontSize: 12 }} />
        <Line type="monotone" dataKey="customers" name="New customers" stroke="#315fea" strokeWidth={2.5} dot={{ r: 3.5, fill: '#315fea', stroke: '#fff', strokeWidth: 2 }} activeDot={{ r: 5, strokeWidth: 3, stroke: '#fff' }} />
      </LineChart>
    </ResponsiveContainer></div>
  </article>;
}
