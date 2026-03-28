import React from 'react';
// استيراد الأيقونات المناسبة لكل إحصائية
import {
  Package,
  Building2,
  Tags,
  Users,
  LayoutGrid,
  RefreshCcw,
  CheckCircle2,
  Clock,
} from 'lucide-react';

const statCards = [
  {
    label: 'TOTAL BOOKINGS',
    value: '1,284',
    icon: <Package size={24} />,
    tone: 'blue',
  },
  {
    label: 'COMPANIES',
    value: '78',
    icon: <Building2 size={24} />,
    tone: 'red',
  },
  {
    label: 'CATEGORIES',
    value: '42',
    icon: <Tags size={24} />,
    tone: 'purple',
  },
  { label: 'USERS', value: '986', icon: <Users size={24} />, tone: 'yellow' },
  {
    label: 'GROUPS',
    value: '16',
    icon: <LayoutGrid size={24} />,
    tone: 'cyan',
  },
  {
    label: 'ACTIVE BOOKINGS',
    value: '367',
    icon: <RefreshCcw size={24} />,
    tone: 'orange',
  },
  {
    label: 'COMPLETED',
    value: '812',
    icon: <CheckCircle2 size={24} />,
    tone: 'green',
  },
  { label: 'PENDING', value: '105', icon: <Clock size={24} />, tone: 'gold' },
];

const Dashboard: React.FC = () => {
  return (
    <section className="cyber-dashboard">
      <div className="cyber-page-header">
        <div>
          <p className="cyber-page-kicker">Live Overview</p>
          <h2 className="cyber-page-title">Dark Operations Dashboard</h2>
        </div>
        <div className="cyber-page-chip">Realtime Node Matrix</div>
      </div>

      <div className="stat-grid">
        {statCards.map((card) => (
          <article
            key={card.label}
            className={`stat-card stat-card-${card.tone}`}
          >
            <div className="stat-card-icon" aria-hidden="true">
              {card.icon}
            </div>
            <p className="stat-card-label">{card.label}</p>
            <h3 className="stat-card-value">{card.value}</h3>
          </article>
        ))}
      </div>

      {/* باقي الكود (Panels) لو حابه تفعليه */}
    </section>
  );
};

export default Dashboard;
