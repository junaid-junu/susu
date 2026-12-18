import {
  Bell, Building2, ClipboardList, FileBarChart2, LayoutDashboard,
  MessageSquareText, Package, Settings2, Users, UserRound,
} from 'lucide-react';

export const navigationSections = [
  {
    title: 'MAIN NAVIGATION',
    items: [
      { label: 'Dashboard', path: '/', icon: LayoutDashboard },
      { label: 'Facilities', path: '/facilities', icon: Building2 },
      { label: 'Customers', path: '/customers', icon: Users },
      { label: 'Facility Owners', path: '/owners', icon: UserRound },
      { label: 'Subscriptions', path: '/subscriptions', icon: Package },
      { label: 'Feedback & Reviews', path: '/feedback', icon: MessageSquareText },
      { label: 'Facility Requests', path: '/requests', icon: ClipboardList, badge: '3' },
    ],
  },
  {
    title: 'ADMIN',
    items: [
      { label: 'Notifications', path: '/notifications', icon: Bell, unread: true },
      { label: 'Reports', path: '/reports', icon: FileBarChart2 },
      { label: 'Settings', path: '/settings', icon: Settings2 },
    ],
  },
];
