import React, { useState } from 'react';
import { ArrowRight, Ellipsis, MapPin } from 'lucide-react';
import { IconButton, Menu, MenuItem, Tooltip } from '@mui/material';

function ApprovalStatus({ status }) { return <span className={`dashboard-status ${status.toLowerCase()}`}><i />{status}</span>; }

export default function RecentFacilitiesTable({ facilities, onViewAll, onOpen, onReview }) {
  const [actionAnchor, setActionAnchor] = useState(null);
  const [actionFacility, setActionFacility] = useState(null);
  const openActions = (event, facility) => { event.stopPropagation(); setActionAnchor(event.currentTarget); setActionFacility(facility); };
  const closeActions = () => { setActionAnchor(null); setActionFacility(null); };
  return <article className="dashboard-panel dashboard-facilities-panel">
    <header className="dashboard-panel-header">
      <div><span className="dashboard-panel-icon blue"><MapPin size={16} /></span><div><h2>Recent facility registrations</h2><p>The latest facilities added to SUSU</p></div></div>
      <button type="button" className="dashboard-view-link" onClick={onViewAll}>View all <ArrowRight size={14} /></button>
    </header>
    {facilities.length ? <div className="dashboard-facilities-table-wrap"><table className="dashboard-facilities-table">
      <thead><tr><th>FACILITY</th><th>CATEGORY</th><th>OWNER</th><th>STATUS</th><th aria-label="Actions" /></tr></thead>
      <tbody>{facilities.map((facility) => <tr key={facility.id}>
        <td><button className="dashboard-facility-name" onClick={() => onOpen(facility)}><span className="facility-pin"><MapPin size={15} /></span><span><strong>{facility.name}</strong><small>{facility.city}, {facility.state}</small></span></button></td>
        <td><span className="dashboard-category-text">{facility.category}</span></td><td>{facility.owner}</td>
        <td><ApprovalStatus status={facility.status} /></td>
        <td><Tooltip title="Facility actions"><IconButton size="small" aria-label={`Actions for ${facility.name}`} onClick={(event) => openActions(event, facility)}><Ellipsis size={17} /></IconButton></Tooltip></td>
      </tr>)}</tbody>
    </table></div> : <div className="dashboard-empty"><span>No recent registrations</span><p>New facility listings will appear here.</p></div>}
    <Menu anchorEl={actionAnchor} open={Boolean(actionAnchor)} onClose={closeActions}>
      <MenuItem onClick={() => { const facility = actionFacility; closeActions(); if (facility) onOpen(facility); }}>Open facility record</MenuItem>
      {actionFacility?.status === 'Pending' && <MenuItem onClick={() => { const facility = actionFacility; closeActions(); if (facility) onReview(facility); }}>Review approval</MenuItem>}
    </Menu>
    <footer className="dashboard-panel-footer">Showing <strong>{facilities.length}</strong> of <strong>2,846</strong> facilities <button onClick={onViewAll}>Open facility directory <ArrowRight size={13} /></button></footer>
  </article>;
}
