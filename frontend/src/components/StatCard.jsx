import React from 'react';

const StatCard = ({ title, value, change, icon, trend }) => {
  const trendColor = trend === 'success' ? 'var(--success)' : trend === 'warning' ? 'var(--warning)' : trend === 'danger' ? 'var(--danger)' : 'var(--text-muted)';
  const bgTrend = trend === 'success' ? 'var(--success-bg)' : trend === 'warning' ? 'var(--warning-bg)' : trend === 'danger' ? 'var(--danger-bg)' : 'var(--surface)';

  return (
    <div className="glass-panel flex-col gap-4">
      <div className="flex justify-between items-start">
        <div className="flex flex-col" style={{ flex: 1, minWidth: 0, paddingRight: '1rem' }}>
          <div className="text-sm text-muted" style={{ lineHeight: '1.3', marginBottom: '0.25rem' }}>{title}</div>
          <div className="text-2xl" style={{ whiteSpace: 'nowrap' }}>{value}</div>
        </div>
        <div className="stat-card-icon" style={{ background: bgTrend }}>
          {icon}
        </div>
      </div>
      <div className="text-xs" style={{ color: trendColor }}>
        {change}
      </div>
    </div>
  );
};

export default StatCard;
