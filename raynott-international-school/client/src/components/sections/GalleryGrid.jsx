import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import './GalleryGrid.css';

export const GalleryGrid = ({ items = [], showFilters = true }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(-1);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map((item) => item.category)))],
    [items]
  );

  const filteredItems = useMemo(
    () =>
      selectedCategory === 'All'
        ? items
        : items.filter((item) => item.category === selectedCategory),
    [items, selectedCategory]
  );

  const activeItem = activeIndex >= 0 ? filteredItems[activeIndex] : null;

  const showPrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? filteredItems.length - 1 : prev - 1));
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev >= filteredItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="gallery">
      {showFilters && (
        <div className="gallery__filters" role="group" aria-label="Filter gallery by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`gallery__filter-btn ${
                selectedCategory === category ? 'gallery__filter-btn--active' : ''
              }`}
              aria-pressed={selectedCategory === category}
              onClick={() => {
                setSelectedCategory(category);
                setActiveIndex(-1);
              }}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      <div className="gallery__grid">
        {filteredItems.map((item, idx) => (
          <figure className="gallery__card" key={item.id}>
            <button
              type="button"
              className="gallery__trigger"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open larger view of ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                width="600"
                height="400"
                loading="lazy"
                decoding="async"
              />
            </button>
            <figcaption className="gallery__caption">
              <span className="badge badge--navy">{item.category}</span>
              <span className="gallery__title">{item.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <Modal
        isOpen={Boolean(activeItem)}
        onClose={() => setActiveIndex(-1)}
        title={activeItem?.title || 'Gallery Preview'}
      >
        {activeItem && (
          <div className="gallery__lightbox">
            <img
              src={activeItem.image}
              alt={activeItem.alt}
              className="gallery__lightbox-img"
            />
            <div className="gallery__lightbox-footer">
              <span className="badge badge--navy">{activeItem.category}</span>
              <div className="gallery__lightbox-nav">
                <Button type="button" variant="outline" size="sm" onClick={showPrev}>
                  <ChevronLeft size={16} aria-hidden="true" /> Previous
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={showNext}>
                  Next <ChevronRight size={16} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
