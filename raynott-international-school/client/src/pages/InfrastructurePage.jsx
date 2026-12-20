import { Card } from '../components/common/Card';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { CAMPUS_DATA } from '../data/campusData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './InfrastructurePage.css';

export default function InfrastructurePage() {
  useDocumentMeta({
    title: 'Infrastructure',
    description:
      'Explore Raynott International School’s 12-acre campus: smart classrooms, STEM & robotics labs, 750-seat auditorium, and athletics complex.',
    path: '/infrastructure',
  });

  return (
    <div className="infrastructure-page">
      <PageHero
        eyebrow="Campus Spaces"
        title="Modern Infrastructure Designed for Learning"
        subtitle="A 12-acre green learning environment engineered for safety, natural light, collaborative inquiry, and athletics."
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Key Wings"
            title="Academic, Innovation & Athletics Complexes"
          />
          <div className="grid grid--2">
            {CAMPUS_DATA.infrastructure.map((block) => (
              <Card key={block.title} variant="interactive" className="infra-card">
                <img
                  src={block.image}
                  alt={block.alt}
                  width="800"
                  height="520"
                  loading="lazy"
                  decoding="async"
                  className="infra-card__img"
                />
                <h3>{block.title}</h3>
                <p className="text-muted">{block.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
