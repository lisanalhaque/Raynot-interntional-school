import { Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FALLBACK_NEWS } from '../../data/newsData';
import { schoolApi } from '../../services/schoolApi';
import { formatDisplayDate } from '../../utils/formatters';
import { Card } from '../common/Card';
import './NewsListSection.css';

const CATEGORIES = ['All', 'Academics', 'Events', 'Sports', 'Achievements', 'Circulars'];

export const NewsListSection = ({ limit = 0, showFilter = false }) => {
  const [category, setCategory] = useState('All');
  const [items, setItems] = useState(FALLBACK_NEWS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    schoolApi
      .fetchNews(category === 'All' ? '' : category)
      .then((data) => {
        if (active) setItems(data);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [category]);

  const visibleItems = limit > 0 ? items.slice(0, limit) : items;

  return (
    <div className="news-section">
      {showFilter && (
        <div className="news-section__filters" role="group" aria-label="Filter news by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`news-section__filter-btn ${
                category === cat ? 'news-section__filter-btn--active' : ''
              }`}
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {isLoading ? (
        <p className="text-muted" aria-live="polite">
          Loading latest updates...
        </p>
      ) : (
        <div className="grid grid--3">
          {visibleItems.map((item) => (
            <Card key={item.slug} variant="interactive" className="news-card">
              <div className="news-card__meta">
                <span className="badge">{item.category}</span>
                <time className="news-card__date" dateTime={item.publishedAt}>
                  <Calendar size={14} aria-hidden="true" />
                  <span>{formatDisplayDate(item.publishedAt)}</span>
                </time>
              </div>
              <h3 className="news-card__title">{item.title}</h3>
              <p className="news-card__summary">{item.summary}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
