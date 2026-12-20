import './Card.css';

export const Card = ({ children, variant = 'default', className = '' }) => {
  return <article className={`card card--${variant} ${className}`.trim()}>{children}</article>;
};
