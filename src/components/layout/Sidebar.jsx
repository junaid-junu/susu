import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ChevronLeft, LogOut, MoreHorizontal, Settings, X } from 'lucide-react';
import { Menu, MenuItem, Tooltip } from '@mui/material';
import { logout } from '../../features/auth/store/authSlice';
import { Avatar } from '../common';
import { navigationSections } from './navigation';

export default function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onClose }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const admin = useSelector((state) => state.auth.user);
  const [profileAnchor, setProfileAnchor] = useState(null);
  const compact = collapsed && !mobileOpen;
  const adminName = admin?.name || 'Alex Morgan';
  const adminRole = admin?.role || 'Super Admin';

  const closeProfileMenu = () => setProfileAnchor(null);
  const openSettings = () => {
    closeProfileMenu();
    navigate('/settings', { state: { section: 'Admin profile' } });
    onClose();
  };
  const signOut = () => {
    closeProfileMenu();
    dispatch(logout());
    navigate('/login');
  };

  return <>
    <aside className={`susu-sidebar${compact ? ' is-collapsed' : ''}${mobileOpen ? ' is-mobile-open' : ''}`} aria-label="Main navigation">
      <div className="susu-sidebar-brand-row">
        <NavLink to="/" className="susu-brand" aria-label="SUSU Admin home" onClick={onClose}>
          <span className="susu-brand-mark">s</span>
          {!compact && <span className="susu-brand-wordmark">SUSU<span>ADMIN</span></span>}
        </NavLink>
        <button type="button" className="susu-collapse-button" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={onToggleCollapse}><ChevronLeft size={17} /></button>
        <button type="button" className="susu-mobile-close" aria-label="Close navigation" onClick={onClose}><X size={19} /></button>
      </div>

      <nav className="susu-navigation-list" aria-label="Admin portal">
        {navigationSections.map((section) => <section className="susu-navigation-section" key={section.title} aria-label={section.title}>
          {!compact && <h2 className="susu-navigation-section-title">{section.title}</h2>}
          <div className="susu-navigation-items">
            {section.items.map(({ label, path, icon: Icon, badge, unread }) => <Tooltip key={label} title={compact ? label : ''} placement="right" arrow>
              <span className="susu-navigation-tooltip-target">
                <NavLink to={path} end={path === '/'} onClick={onClose} className={({ isActive }) => `susu-navigation-link${isActive ? ' is-active' : ''}`} aria-label={compact ? label : undefined}>
                  <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                  {!compact && <span className="susu-navigation-label">{label}</span>}
                  {badge && <span className={`susu-navigation-badge${compact ? ' is-compact' : ''}`}>{compact ? '' : badge}</span>}
                  {unread && <span className={`susu-navigation-unread${compact ? ' is-compact' : ''}`} aria-label="Unread notifications" />}
                </NavLink>
              </span>
            </Tooltip>)}
          </div>
        </section>)}
      </nav>

      <div className="susu-sidebar-profile">
        {compact
          ? <Tooltip title={`${adminName} · ${adminRole}`} placement="right"><button type="button" className="susu-profile-compact-trigger" aria-label="Open administrator menu" onClick={(event) => setProfileAnchor(event.currentTarget)}><Avatar name={adminName} /></button></Tooltip>
          : <>
            <Avatar name={adminName} />
            <div className="susu-admin-identity"><strong>{adminName}</strong><small>{adminRole}</small></div>
            <button type="button" className="susu-profile-menu-trigger" aria-label="Open administrator menu" onClick={(event) => setProfileAnchor(event.currentTarget)}><MoreHorizontal size={19} /></button>
          </>}
        <Menu anchorEl={profileAnchor} open={Boolean(profileAnchor)} onClose={closeProfileMenu} anchorOrigin={{ vertical: 'top', horizontal: 'right' }} transformOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
          <MenuItem onClick={openSettings}><Settings size={15} />Profile settings</MenuItem>
          <MenuItem onClick={signOut}><LogOut size={15} />Log out</MenuItem>
        </Menu>
      </div>
    </aside>
    {mobileOpen && <button type="button" className="susu-sidebar-scrim" aria-label="Close navigation" onClick={onClose} />}
  </>;
}
