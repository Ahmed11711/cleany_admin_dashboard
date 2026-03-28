import React from 'react';
import { NavLink } from 'react-router-dom';
// استيراد أيقونات احترافية
import {
  CalendarCheck,
  Building2,
  Tags,
  Users,
  Gift,
  CreditCard,
} from 'lucide-react';

const navigationGroups = [
  {
    label: 'Inside Board',
    items: [
      {
        label: 'Bookings',
        path: '/bookings',
        icon: <CalendarCheck size={20} />,
      },
      { label: 'Companies', path: '/companies', icon: <Building2 size={20} /> },
      { label: 'Categories', path: '/categories', icon: <Tags size={20} /> },
      { label: 'Users', path: '/users', icon: <Users size={20} /> },
      { label: 'Offers', path: '/offers', icon: <Gift size={20} /> },
      {
        label: 'Transactions',
        path: '/transactions',
        icon: <CreditCard size={20} />,
      },
    ],
  },
];

const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <div>
        <h2 className="sidebar-brand">
          Cleany<span> admin</span>
        </h2>

        <nav aria-label="Sidebar Navigation" className="sidebar-nav">
          {navigationGroups.map((group) => (
            <div key={group.label} className="sidebar-group">
              <p className="sidebar-group-label">{group.label}</p>
              <ul className="sidebar-list">
                {group.items.map((item) => (
                  <li key={item.path} className="sidebar-item">
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        isActive
                          ? 'sidebar-link sidebar-link-active'
                          : 'sidebar-link'
                      }
                    >
                      <span className="sidebar-link-icon">{item.icon}</span>
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
