import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import './StatusAlert.css';

const ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

export const StatusAlert = ({ type = 'info', message = '', children = null }) => {
  if (!message && !children) return null;
  const Icon = ICONS[type] || Info;

  return (
    <div
      className={`status-alert status-alert--${type}`}
      role={type === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      <Icon className="status-alert__icon" size={20} aria-hidden="true" />
      <div className="status-alert__body">
        {message && <p className="status-alert__message">{message}</p>}
        {children}
      </div>
    </div>
  );
};
