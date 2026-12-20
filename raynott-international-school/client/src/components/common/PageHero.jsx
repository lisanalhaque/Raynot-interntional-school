import './PageHero.css';

export const PageHero = ({ eyebrow = '', title, subtitle = '', children = null }) => {
  return (
    <section className="page-hero">
      <div className="container">
        {eyebrow && <p className="page-hero__eyebrow">{eyebrow}</p>}
        <h1 className="page-hero__title">{title}</h1>
        {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
        {children && <div className="page-hero__actions">{children}</div>}
      </div>
    </section>
  );
};
