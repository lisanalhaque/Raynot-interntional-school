import { HOME_DATA } from '../../data/homeData';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { Button } from '../common/Button';
import './HeroSection.css';

export const HeroSection = ({ onEnquireClick }) => {
  const { heroImage } = HOME_DATA;

  return (
    <section className="hero-section">
      <div className="container hero-section__grid">
        <div className="hero-section__content">
          <span className="badge">Admissions Open 2027–28</span>
          <h1 className="hero-section__title">
            {SCHOOL_INFO.name} &ndash; {SCHOOL_INFO.tagline}
          </h1>
          <p className="hero-section__quote">&ldquo;{SCHOOL_INFO.heroQuote}&rdquo;</p>
          <div className="hero-section__actions">
            <Button to="/admissions/online-form" variant="primary" size="lg">
              Apply for Admission
            </Button>
            <Button to="/about" variant="outline-light" size="lg">
              Explore Our School
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={onEnquireClick}
            >
              Enquire Now
            </Button>
          </div>
        </div>

        <figure className="hero-section__media">
          <img
            src={heroImage.src}
            alt={heroImage.alt}
            width={heroImage.width}
            height={heroImage.height}
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  );
};
