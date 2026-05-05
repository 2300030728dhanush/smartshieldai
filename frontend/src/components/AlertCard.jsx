import React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react';

const AlertCard = ({ type, title, desc, time }) => {
  const isDanger = type === 'danger';
  const isWarning = type === 'warning';
  const isSuccess = type === 'success';

  const iconColor = isDanger ? 'var(--danger)' : isWarning ? 'var(--warning)' : 'var(--success)';
  const bgColor = isDanger ? 'var(--danger-bg)' : isWarning ? 'var(--warning-bg)' : 'var(--success-bg)';
  const borderColor = isDanger ? 'rgba(239, 68, 68, 0.2)' : isWarning ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)';

  return (
    <div className="glass-panel flex-col gap-2 relative overflow-hidden" style={{ borderLeft: `4px solid ${iconColor}`, backgroundColor: bgColor, borderColor: borderColor }}>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          {isDanger && <AlertCircle size={18} color={iconColor} />}
          {isWarning && <AlertTriangle size={18} color={iconColor} />}
          {isSuccess && <CheckCircle size={18} color={iconColor} />}
          <span className="text-lg" style={{ fontWeight: 600 }}>{title}</span>
        </div>
        <span className="text-xs text-muted">{time}</span>
      </div>
      <p className="text-sm text-muted">{desc}</p>
    </div>
  );
};

export default AlertCard;
