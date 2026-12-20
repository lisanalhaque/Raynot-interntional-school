import { Card } from '../components/common/Card';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { CAMPUS_DATA } from '../data/campusData';
import { HOME_DATA } from '../data/homeData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './ActivitiesEventsPage.css';

export default function ActivitiesEventsPage() {
  useDocumentMeta({
    title: 'Activities & Events',
    description:
      'Annual cultural fests, STEM summits, sports championships, and community outreach at Raynott International School.',
    path: '/activities-events',
  });

  return (
    <div className="activities-page">
      <PageHero
        eyebrow="Co-Curricular Calendar"
        title="Activities & Signature Campus Events"
        subtitle="Building stage confidence, athletic grit, and social responsibility year-round."
      />

      <section className="section">
        <div className="container stack-lg">
          <div>
            <SectionHeading eyebrow="Annual Traditions" title="Flagship School Events" />
            <div className="grid grid--2">
              {CAMPUS_DATA.activitiesEvents.map((ev) => (
                <Card key={ev.title} variant="accent">
                  <span className="badge">{ev.season}</span>
                  <h3 className="activities-card__title">{ev.title}</h3>
                  <p className="text-muted">{ev.description}</p>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Sports & Arts" title="Athletic & Creative Arenas" />
            <Card>
              <ul className="prose-list">
                {HOME_DATA.sportsActivities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
