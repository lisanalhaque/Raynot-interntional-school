import { useScrollReveal } from '../../hooks/useScrollReveal';
import './RevealOnScroll.css';

export const RevealOnScroll = ({ children, className = '' }) => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'reveal--visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
};
