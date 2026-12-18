import React from 'react';
import { CreditCard } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

export default function SubscriptionDistributionChart({ data, total }) {
  return <article className="dashboard-panel secondary-analytics-card subscription-mix-card">
    <header className="dashboard-panel-header"><div><span className="dashboard-panel-icon indigo"><CreditCard size={16} /></span><div><h2>Subscription mix</h2><p>Active paid customer plans</p></div></div></header>
    <div className="subscription-mix-body">
      <div className="subscription-mix-chart"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius="66%" outerRadius="88%" paddingAngle={3} stroke="none">
        {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
      </Pie><Tooltip formatter={(value) => [`${value}%`, 'Share']} contentStyle={{ border: '1px solid #e6ebf2', borderRadius: 9, fontSize: 11 }} /></PieChart></ResponsiveContainer><div className="subscription-mix-center"><strong>{total}</strong><small>Paid</small></div></div>
      <div className="subscription-mix-legend">{data.map((entry) => <div key={entry.name}><span><i style={{ background: entry.color }} />{entry.name}</span><strong>{entry.value}%</strong><small>{entry.count.toLocaleString('en-IN')} customers</small></div>)}</div>
    </div>
  </article>;
}
