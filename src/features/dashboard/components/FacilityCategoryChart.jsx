import React from 'react';
import { Building2 } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

export default function FacilityCategoryChart({ categories, total }) {
  return <article className="dashboard-panel category-panel">
    <header className="dashboard-panel-header">
      <div><span className="dashboard-panel-icon indigo"><Building2 size={16} /></span><div><h2>Facility categories</h2><p>Share of registered facilities</p></div></div>
      <span className="dashboard-category-total">4 categories</span>
    </header>
    <div className="dashboard-donut-wrap"><ResponsiveContainer width="100%" height="100%">
      <PieChart><Pie data={categories} dataKey="value" nameKey="name" innerRadius="68%" outerRadius="88%" paddingAngle={3} stroke="none" cornerRadius={4}>
        {categories.map((category) => <Cell key={category.name} fill={category.color} />)}
      </Pie><Tooltip formatter={(value) => [`${value}%`, 'Facilities']} contentStyle={{ border: '1px solid #e6ebf2', borderRadius: 9, fontSize: 11 }} /></PieChart>
    </ResponsiveContainer><div className="dashboard-donut-center"><strong>{total}</strong><span>Total facilities</span></div></div>
    <div className="dashboard-category-legend">{categories.map((category) => <div key={category.name}><span><i style={{ background: category.color }} />{category.name}</span><strong>{category.value}%</strong></div>)}</div>
  </article>;
}
