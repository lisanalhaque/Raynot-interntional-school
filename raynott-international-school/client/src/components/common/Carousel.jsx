import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useState } from 'react';
import './Carousel.css';

export const Carousel = ({ items = [], label = 'Testimonials' }) => {
  const [index, setIndex] = useState(0);
  if (items.length === 0) return null;

  const goPrev = () => setIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  const goNext = () => setIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));

  const current = items[index];

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="carousel__slide" aria-live="polite">
        <Quote className="carousel__quote-icon" size={28} aria-hidden="true" />
        <blockquote className="carousel__quote">{current.quote}</blockquote>
        <p className="carousel__author">{current.author}</p>
        <p className="carousel__role">{current.role}</p>
      </div>

      <div className="carousel__controls">
        <button
          type="button"
          className="carousel__btn"
          onClick={goPrev}
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>

        <div className="carousel__dots">
          {items.map((item, idx) => (
            <button
              key={item.author}
              type="button"
              className={`carousel__dot ${idx === index ? 'carousel__dot--active' : ''}`}
              aria-label={`View testimonial ${idx + 1} of ${items.length}`}
              aria-pressed={idx === index}
              onClick={() => setIndex(idx)}
            />
          ))}
        </div>

        <button
          type="button"
          className="carousel__btn"
          onClick={goNext}
          aria-label="Next testimonial"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
