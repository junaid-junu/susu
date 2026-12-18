import React from 'react';
import { ArrowRight, Building2, CreditCard, UserRound, ClipboardCheck } from 'lucide-react';

const activityIcons = { facility: Building2, customer: UserRound, subscription: CreditCard, request: ClipboardCheck };

export default function RecentActivityFeed({ activities, onViewAll }) {
  return <section className="dashboard-panel recent-activity-panel">
    <header className="dashboard-panel-header"><div><h2>Recent activity</h2><p>A live view of updates across the SUSU network</p></div><button type="button" className="dashboard-view-link" onClick={onViewAll}>View reports <ArrowRight size={14} /></button></header>
    {activities.length ? <div className="activity-feed-list">{activities.map((activity) => { const Icon = activityIcons[activity.type] || Building2; return <article className="activity-feed-row" key={activity.id}>
      <span className={`activity-feed-icon ${activity.type}`}><Icon size={16} /></span><span className="activity-feed-copy"><strong>{activity.title}</strong><small>{activity.detail}</small></span><time>{activity.time}</time>
    </article>; })}</div> : <div className="dashboard-empty"><span>No recent activity</span><p>Platform updates will appear here.</p></div>}
  </section>;
}
