import React from 'react';
import { ArrowRight, Building2, CalendarDays, ClipboardList } from 'lucide-react';

export default function PendingApprovals({ facilities, total, onOpen, onViewAll }) {
  return <article className="dashboard-panel dashboard-approvals-panel">
    <header className="dashboard-panel-header">
      <div><span className="dashboard-panel-icon amber"><ClipboardList size={16} /></span><div><h2>Pending approvals</h2><p>Facility listings waiting for review</p></div></div>
      <span className="dashboard-approval-count">{total}</span>
    </header>
    {facilities.length ? <div className="dashboard-approval-list">{facilities.map((facility) => <button className="dashboard-approval-row" key={facility.id} onClick={() => onOpen(facility)}>
      <span className="dashboard-approval-building"><Building2 size={17} /></span>
      <span className="dashboard-approval-copy"><strong>{facility.name}</strong><small>{facility.category}</small><small className="dashboard-approval-date"><CalendarDays size={12} /> Submitted {facility.date}</small></span>
      <ArrowRight size={16} />
    </button>)}</div> : <div className="dashboard-empty"><span>You’re all caught up</span><p>No facilities are waiting for review.</p></div>}
    <button type="button" className="dashboard-review-link" onClick={onViewAll}>Review all pending requests <ArrowRight size={14} /></button>
  </article>;
}
