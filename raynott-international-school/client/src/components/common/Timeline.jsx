import './Timeline.css';

export const Timeline = ({ items = [] }) => {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li className="timeline__item" key={`${item.year}-${item.title}`}>
          <span className="timeline__badge">{item.year}</span>
          <div className="timeline__content">
            <h3 className="timeline__title">{item.title}</h3>
            <p className="timeline__description">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
};
