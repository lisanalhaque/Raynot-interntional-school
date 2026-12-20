import { Card } from '../components/common/Card';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { CAMPUS_DATA } from '../data/campusData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './StudentLifePage.css';

export default function StudentLifePage() {
  useDocumentMeta({
    title: 'Student Life',
    description:
      'Discover student houses, clubs, mentorship, and social-emotional wellbeing programmes at Raynott International School.',
    path: '/student-life',
  });

  return (
    <div className="student-life-page">
      <PageHero
        eyebrow="Campus Culture"
        title="Student Life at Raynott"
        subtitle="Belonging, teamwork, and student leadership through our four houses, 20+ clubs, and pastoral care."
      />

      <section className="section">
        <div className="container stack-lg">
          <div>
            <SectionHeading
              eyebrow="House System"
              title="Four Houses, One Spirit"
              subtitle="Inter-house competitions cultivate camaraderie across academics, sports, and service."
            />
            <div className="grid grid--4">
              {CAMPUS_DATA.studentLife.houses.map((house) => (
                <Card key={house.name} variant="accent">
                  <h3>{house.name}</h3>
                  <p className="text-muted">Motto: {house.motto}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid grid--2">
            <Card>
              <h3>Clubs &amp; Societies</h3>
              <ul className="prose-list">
                {CAMPUS_DATA.studentLife.clubs.map((club) => (
                  <li key={club}>{club}</li>
                ))}
              </ul>
            </Card>

            <Card variant="navy">
              <h3>Pastoral Care &amp; Student Voice</h3>
              <ul className="prose-list student-life__navy-list">
                {CAMPUS_DATA.studentLife.pastoralCare.map((item) => (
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
