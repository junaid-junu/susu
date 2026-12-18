import React, { useState } from 'react';
import { ArrowRight, Ellipsis, Filter, Package, Plus, Trash2, Users } from 'lucide-react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Menu, MenuItem } from '@mui/material';
import { CrudDialog, PageHeading, Status, TableFrame, Avatar, useModal } from '../../../components/common';
import { subscriptions, packages } from '../../../utils/mockData';

function PackageCard({ data, onEdit, onDelete }) {
  const [anchor, setAnchor] = useState(null);
  return <article className="package-card">
    <div className="package-card-top"><span className={`package-icon ${data.type.toLowerCase()}`}><Package size={19} /></span><button type="button" className="row-more" aria-label={`Actions for ${data.name} package`} onClick={(event) => setAnchor(event.currentTarget)}><Ellipsis size={18} /></button></div>
    <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
      <MenuItem onClick={() => { setAnchor(null); onEdit(); }}>Edit package</MenuItem>
      <MenuItem onClick={() => { setAnchor(null); onDelete(); }}><Trash2 size={15} /> Delete package</MenuItem>
    </Menu>
    <span className="package-kicker">{data.type} PACKAGE</span><h3>{data.name}</h3>
    <p className="package-price">₹{Number(data.price).toLocaleString('en-IN')}<small> / {data.validity}</small></p>
    <div className="package-divider" /><div className="package-detail"><Users size={15} /> Up to {data.users} {Number(data.users) === 1 ? 'user' : 'users'}</div>
    <p className="package-benefits">{data.benefits}</p>
    <div className="package-bottom"><Status>{data.enabled ? 'Active' : 'Inactive'}</Status><button type="button" onClick={onEdit}>Edit package <ArrowRight size={14} /></button></div>
  </article>;
}

export default function SubscriptionsPage() {
  const [tab, setTab] = useState('Subscriptions');
  const [search, setSearch] = useState('');
  const [payment, setPayment] = useState('');
  const [status, setStatus] = useState('');
  const [subscriptionRows] = useState(subscriptions);
  const [packageRows, setPackageRows] = useState(packages);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const modal = useModal();

  const rows = subscriptionRows.filter((row) => (row.customer + row.plan + row.id).toLowerCase().includes(search.toLowerCase()) && (!payment || row.payment === payment) && (!status || row.status === status));
  const columns = [
    { key: 'customer', label: 'CUSTOMER', render: (row) => <span className="person-cell"><Avatar name={row.customer} /><span><b>{row.customer}</b><small>{row.id}</small></span></span> },
    { key: 'plan', label: 'PLAN', render: (row) => <span className="plan-name"><Package size={15} />{row.plan}</span> },
    { key: 'start', label: 'START DATE' }, { key: 'expiry', label: 'EXPIRY DATE' }, { key: 'amount', label: 'AMOUNT' },
    { key: 'payment', label: 'PAYMENT', render: (row) => <Status>{row.payment}</Status> },
    { key: 'status', label: 'STATUS', render: (row) => <Status>{row.status}</Status> },
  ];

  function savePackage(value) {
    const next = { ...value, price: Number(value.price), users: Number(value.users || 1), enabled: value.enabled !== 'Inactive' };
    setPackageRows((current) => next.id.startsWith('NEW-') ? [{ ...next, id: `PKG-${Date.now()}` }, ...current] : current.map((item) => item.id === next.id ? next : item));
  }

  return <>
    <PageHeading eyebrow="REVENUE" title="Subscriptions" description="Manage customer subscriptions and the packages that power them." action={tab === 'Packages' ? <button type="button" className="primary-btn" onClick={modal.add}><Plus size={17} /> Create package</button> : null} />
    <div className="tab-strip"><button className={tab === 'Subscriptions' ? 'active' : ''} onClick={() => setTab('Subscriptions')}>Subscriptions <span>6,782</span></button><button className={tab === 'Packages' ? 'active' : ''} onClick={() => setTab('Packages')}>Packages <span>{packageRows.length}</span></button></div>
    {tab === 'Subscriptions' ? <>
      <div className="mini-stats"><span><b>6,782</b> Active subscriptions</span><span><b>₹8.4L</b> Monthly revenue</span><span><b>94.8%</b> Renewal rate</span><span><b>132</b> Expiring this month</span></div>
      <TableFrame title="All subscriptions" description="Customer plan and payment status." columns={columns} rows={rows} search={search} setSearch={setSearch} filters={[
        { label: 'All payment statuses', value: payment, set: setPayment, options: ['Paid', 'Pending'] },
        { label: 'All subscription statuses', value: status, set: setStatus, options: ['Active', 'Pending', 'Expired'] },
      ]} right={<button type="button" className="filter-btn" onClick={() => { setPayment(''); setStatus(''); }}><Filter size={15} /> Clear filters</button>} />
    </> : <div className="package-grid">
      {packageRows.map((item) => <PackageCard key={item.id} data={item} onEdit={() => modal.edit({ ...item, enabled: item.enabled ? 'Active' : 'Inactive' })} onDelete={() => setDeleteTarget(item)} />)}
      <button type="button" className="package-add" onClick={modal.add}><span><Plus size={19} /></span><b>Create a package</b><small>Build a plan for your customers</small></button>
    </div>}
    {tab === 'Packages' && <div className="coming-soon"><span>Coming soon</span><b>Corporate package</b><p>Corporate subscription plans are reserved for a future phase.</p></div>}
    <CrudDialog open={modal.open} onClose={modal.close} title={modal.item ? 'Edit package' : 'Create package'} initial={modal.item} onSave={savePackage} fields={[
      { name: 'name', label: 'Package name', required: true },
      { name: 'type', label: 'Package type', options: ['Single', 'Family'], required: true },
      { name: 'price', label: 'Price (₹)', type: 'number', required: true },
      { name: 'validity', label: 'Validity', options: ['1 month', '6 months', '12 months'] },
      { name: 'users', label: 'User limit', type: 'number' },
      { name: 'benefits', label: 'Benefits', multiline: true },
      { name: 'enabled', label: 'Package status', options: ['Active', 'Inactive'] },
    ]} />
    <Dialog open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)}>
      <DialogTitle>Delete package?</DialogTitle><DialogContent>Customers with existing subscriptions keep their current plan. This package will be removed from new sign-ups.</DialogContent>
      <DialogActions><Button onClick={() => setDeleteTarget(null)} color="inherit">Cancel</Button><Button color="error" onClick={() => { setPackageRows((current) => current.filter((item) => item.id !== deleteTarget.id)); setDeleteTarget(null); }}>Delete package</Button></DialogActions>
    </Dialog>
  </>;
}
