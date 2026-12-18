import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Bell, ChevronDown, ChevronRight, LogOut, Menu, Search, User } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../features/auth/store/authSlice';
import { Avatar } from '../common';

const pageTitles = {
  '/': 'Overview', '/facilities': 'Facilities', '/customers': 'Customers', '/owners': 'Facility owners',
  '/subscriptions': 'Subscriptions', '/feedback': 'Feedback & reviews', '/requests': 'Facility requests',
  '/notifications': 'Notifications', '/reports': 'Reports & analytics', '/settings': 'Settings',
};

export default function Header({ onOpenNavigation }) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [search, setSearch] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const adminName = user?.name || 'Alex Morgan';
  const signOut = () => { dispatch(logout()); navigate('/login'); };
  const openSettings = () => { setProfileOpen(false); navigate('/settings'); };

  return <header className="topbar">
    <div className="topbar-leading">
      <button type="button" className="mobile-menu" aria-label="Open navigation" onClick={onOpenNavigation}><Menu size={19} /></button>
      <div className="breadcrumb"><span>Workspace</span><ChevronRight size={13} /><b>{pageTitles[location.pathname] || 'Overview'}</b></div>
    </div>
    <div className="topbar-actions">
      <label className="global-search"><Search size={16} /><input aria-label="Search the admin portal" placeholder="Search anything..." value={search} onChange={(event) => setSearch(event.target.value)} /><kbd>⌘ K</kbd></label>
      <div className="topbar-notifications">
        <button type="button" className="icon-button notification-trigger" aria-label="Show notifications" aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen((value) => !value)}><Bell size={17} /><i /></button>
        {notificationsOpen && <div className="notification-pop"><b>Notifications</b><span className="pop-unread">2 new</span><p><i className="notif-dot blue" /> 2 facility registrations need review</p><p><i className="notif-dot green" /> Monthly report is ready to view</p><button type="button" onClick={() => { setNotificationsOpen(false); navigate('/notifications'); }}>View all notifications <ArrowRight size={14} /></button></div>}
      </div>
      <div className="profile-wrap">
        <button type="button" className="profile-button" aria-expanded={profileOpen} onClick={() => setProfileOpen((value) => !value)}><Avatar name={adminName} /><span><b>{adminName}</b><small>{user?.role || 'Super Admin'}</small></span><ChevronDown size={14} /></button>
        {profileOpen && <div className="profile-menu"><button type="button" onClick={openSettings}><User size={15} /> Profile settings</button><button type="button" onClick={signOut}><LogOut size={15} /> Sign out</button></div>}
      </div>
    </div>
  </header>;
}
