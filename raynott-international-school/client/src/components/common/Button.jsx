import { Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Button.css';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  to = '',
  href = '',
  isLoading = false,
  disabled = false,
  className = '',
  onClick,
  ...rest
}) => {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || isLoading}
      onClick={onClick}
      {...rest}
    >
      {isLoading && <Loader2 className="btn__spinner" size={16} aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
};
