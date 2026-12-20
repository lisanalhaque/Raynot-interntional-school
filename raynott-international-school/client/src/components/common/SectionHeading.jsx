import './SectionHeading.css';

export const SectionHeading = ({
  eyebrow = '',
  title,
  subtitle = '',
  align = 'left',
  light = false,
}) => {
  return (
    <div
      className={`section-heading section-heading--${align} ${
        light ? 'section-heading--light' : ''
      }`.trim()}
    >
      {eyebrow && <p className="section-heading__eyebrow">{eyebrow}</p>}
      <h2 className="section-heading__title">{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </div>
  );
};
