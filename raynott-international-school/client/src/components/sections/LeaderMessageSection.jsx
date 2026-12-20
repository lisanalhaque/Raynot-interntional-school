import './LeaderMessageSection.css';

export const LeaderMessageSection = ({ message, reverse = false }) => {
  return (
    <article className={`leader-card ${reverse ? 'leader-card--reverse' : ''}`}>
      <figure className="leader-card__media">
        <img
          src={message.image}
          alt={message.alt}
          width="480"
          height="520"
          loading="lazy"
          decoding="async"
        />
      </figure>
      <div className="leader-card__body">
        <span className="badge badge--navy">{message.role}</span>
        <h3 className="leader-card__name">{message.name}</h3>
        <p className="leader-card__title">{message.title}</p>
        {message.paragraphs.map((paragraph, idx) => (
          <p key={idx} className="leader-card__text">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
};
