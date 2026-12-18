import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Skeleton, TextField } from '@mui/material';

export function Status({ children }) {
  const status = String(children || '').toLowerCase().replaceAll(' ', '-');
  return <span className={`status ${status}`}><i />{children}</span>;
}

export function Avatar({ name = 'Admin', size = 'md' }) {
  const initials = String(name).trim().split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase();
  return <span className={`avatar ${size}`} aria-label={name}>{initials}</span>;
}

export function PageHeading({ eyebrow, title, description, action, children }) {
  return <header className="page-heading">
    <div className="page-heading-copy">
      {eyebrow && <div className="page-eyebrow">{eyebrow}</div>}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
    <div className="heading-actions">{children}{action}</div>
  </header>;
}

export function StatCard({ label, value, change, icon: Icon, tone = 'blue', sub }) {
  return <article className="stat-card">
    <div className="stat-top"><span>{label}</span>{Icon && <span className={`stat-icon ${tone}`}><Icon size={17} /></span>}</div>
    <div className="stat-value">{value}</div>
    <div className="stat-foot">{change && <span className="trend">{change}</span>}{sub && <span>{sub}</span>}</div>
  </article>;
}

export function EmptyState({ title = 'No records found', description = 'Try changing your search or filters.' }) {
  return <div className="shared-empty-state"><span className="shared-empty-mark"><Search size={18} /></span><strong>{title}</strong><p>{description}</p></div>;
}

export function LoadingState({ rows = 4, label = 'Loading content' }) {
  return <div className="shared-loading-state" role="status" aria-label={label} aria-busy="true">
    {Array.from({ length: rows }, (_, index) => <div className="shared-loading-row" key={index}><Skeleton variant="circular" width={32} height={32} /><span><Skeleton variant="text" width="52%" /><Skeleton variant="text" width="78%" /></span><Skeleton variant="rounded" width={78} height={24} /></div>)}
  </div>;
}

export function ErrorState({ title = 'Something went wrong', description = 'Please try again in a moment.', onRetry }) {
  return <div className="shared-error-state" role="alert"><strong>{title}</strong><p>{description}</p>{onRetry && <Button size="small" variant="outlined" onClick={onRetry}>Try again</Button>}</div>;
}

export function DataTable({ columns, rows, onRow, empty = 'No records found', sortKey, sortDirection, onSort }) {
  return <div className="table-scroll"><table className="shared-data-table">
    <thead><tr>{columns.map((column) => <th key={column.key}>
      {onSort && column.key && column.label ? <button type="button" className="table-sort-button" onClick={() => onSort(column.key)}>{column.label}<ArrowUpDown size={12} className={sortKey === column.key ? `sort-indicator ${sortDirection}` : 'sort-indicator'} /></button> : column.label}
    </th>)}</tr></thead>
    <tbody>{rows.length === 0 ? <tr><td className="empty-cell" colSpan={columns.length}><EmptyState title={empty} /></td></tr> : rows.map((row, index) => <tr key={row.id || index} onClick={() => onRow?.(row)} className={onRow ? 'clickable-row' : undefined}>
      {columns.map((column) => <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>)}
    </tr>)}</tbody>
  </table></div>;
}

export function Toolbar({ search, setSearch, filters = [], right }) {
  return <div className="toolbar">
    <div className="toolbar-left">
      <label className="table-search"><Search size={16} /><input aria-label="Search records" placeholder="Search records..." value={search} onChange={(event) => setSearch(event.target.value)} />{search && <button type="button" aria-label="Clear search" onClick={() => setSearch('')}><X size={14} /></button>}</label>
      {filters.map((filter) => <select aria-label={filter.label} key={filter.label} value={filter.value} onChange={(event) => filter.set(event.target.value)}><option value="">{filter.label}</option>{filter.options.map((option) => <option key={option} value={option}>{option}</option>)}</select>)}
    </div>
    {right && <div className="toolbar-right">{right}</div>}
  </div>;
}

export function TableFrame({ title, description, columns, rows, search, setSearch, filters = [], right, onRow, pageSize = 10 }) {
  const [page, setPage] = useState(0);
  const [sortKey, setSortKey] = useState('');
  const [sortDirection, setSortDirection] = useState('asc');
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  useEffect(() => setPage(0), [search, ...filters.map((filter) => filter.value)]);
  useEffect(() => setPage((current) => Math.min(current, pageCount - 1)), [pageCount]);
  const sortedRows = useMemo(() => {
    if (!sortKey) return rows;
    return [...rows].sort((a, b) => {
      const left = a[sortKey] ?? '';
      const rightValue = b[sortKey] ?? '';
      const comparison = typeof left === 'number' && typeof rightValue === 'number'
        ? left - rightValue
        : String(left).localeCompare(String(rightValue), undefined, { numeric: true, sensitivity: 'base' });
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [rows, sortKey, sortDirection]);
  const visibleRows = sortedRows.slice(page * pageSize, (page + 1) * pageSize);
  const first = rows.length ? page * pageSize + 1 : 0;
  const last = Math.min((page + 1) * pageSize, rows.length);
  const changeSort = (key) => {
    if (sortKey === key) setSortDirection((direction) => direction === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDirection('asc'); }
  };

  return <section className="panel list-panel">
    <div className="list-panel-head"><div><h2>{title}</h2><p>{description}</p></div><span className="record-count">{rows.length} <small>records</small></span></div>
    <Toolbar search={search} setSearch={setSearch} filters={filters} right={right} />
    <DataTable columns={columns} rows={visibleRows} onRow={onRow} sortKey={sortKey} sortDirection={sortDirection} onSort={changeSort} />
    <footer className="pagination"><span>Showing <b>{first}–{last}</b> of <b>{rows.length}</b> results</span><div>
      <button type="button" aria-label="Previous page" disabled={page === 0} onClick={() => setPage((current) => Math.max(0, current - 1))}><ChevronLeft size={16} /></button>
      <span className="pagination-page">{page + 1} <small>of {pageCount}</small></span>
      <button type="button" aria-label="Next page" disabled={page + 1 >= pageCount} onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))}><ChevronRight size={16} /></button>
    </div></footer>
  </section>;
}

export function useModal() {
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState(null);
  return { open, item, add: () => { setItem(null); setOpen(true); }, edit: (record) => { setItem(record); setOpen(true); }, close: () => setOpen(false) };
}

export function CrudDialog({ open, onClose, title, fields, initial, onSave }) {
  const [values, setValues] = useState(initial || {});
  const [error, setError] = useState('');
  useEffect(() => { setValues(initial || {}); setError(''); }, [initial, open]);
  const update = (name, value) => setValues((current) => ({ ...current, [name]: value }));
  const submit = (event) => {
    event.preventDefault();
    const missing = fields.find((field) => field.required && !String(values[field.name] || '').trim());
    if (missing) { setError(`${missing.label} is required.`); return; }
    onSave({ ...values, id: values.id || `NEW-${Math.floor(Math.random() * 9000 + 1000)}` });
    onClose();
  };
  return <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" className="shared-form-dialog">
    <form onSubmit={submit}><DialogTitle>{title}</DialogTitle><DialogContent><div className="dialog-grid">
      {fields.map((field) => <TextField key={field.name} label={field.label} type={field.type || 'text'} value={values[field.name] || ''} onChange={(event) => update(field.name, event.target.value)} required={field.required} select={Boolean(field.options)} multiline={field.multiline} minRows={field.multiline ? 3 : undefined} fullWidth size="small">{field.options?.map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}</TextField>)}</div>
      {error && <div className="form-error">{error}</div>}
    </DialogContent><DialogActions><Button onClick={onClose} color="inherit">Cancel</Button><Button type="submit" variant="contained">Save changes</Button></DialogActions></form>
  </Dialog>;
}
