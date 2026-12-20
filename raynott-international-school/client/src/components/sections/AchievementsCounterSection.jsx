import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';
import './AchievementsCounterSection.css';

const CounterItem = ({ label, value, suffix }) => {
  const { ref, count } = useAnimatedCounter(value);

  return (
    <div ref={ref} className="counter-card">
      <p className="counter-card__value">
        {count}
        {suffix}
      </p>
      <p className="counter-card__label">{label}</p>
    </div>
  );
};

export const AchievementsCounterSection = ({ items = [] }) => {
  return (
    <div className="counter-grid">
      {items.map((item) => (
        <CounterItem key={item.label} {...item} />
      ))}
    </div>
  );
};
