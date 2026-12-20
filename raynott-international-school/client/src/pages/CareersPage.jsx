import { Card } from '../components/common/Card';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { CareerApplicationForm } from '../components/forms/CareerApplicationForm';
import { CAMPUS_DATA } from '../data/campusData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './CareersPage.css';

export default function CareersPage() {
  useDocumentMeta({
    title: 'Careers',
    description:
      'Explore teaching, STEM innovation, and student wellbeing career openings at Raynott International School and apply online.',
    path: '/careers',
  });

  return (
    <div className="careers-page">
      <PageHero
        eyebrow="Join Our Faculty"
        title="Careers at Raynott International School"
        subtitle="We seek reflective educators, lab mentors, and counsellors committed to lifelong learning and child-centred teaching."
      />

      <section className="section">
        <div className="container stack-lg">
          <div>
            <SectionHeading eyebrow="Current Vacancies" title="Open Positions" />
            <div className="grid grid--2">
              {CAMPUS_DATA.careerOpenings.map((job) => (
                <Card key={job.title} variant="accent">
                  <div className="career-card__meta">
                    <span className="badge badge--navy">{job.department}</span>
                    <span className="badge">{job.type}</span>
                  </div>
                  <h3 className="career-card__title">{job.title}</h3>
                  <p className="text-muted">{job.qualification}</p>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Apply Online"
              title="Faculty & Staff Application Form"
              subtitle="Submit your profile and optional CV below. Shortlisted candidates will be contacted for a demo lesson and interview."
            />
            <CareerApplicationForm />
          </div>
        </div>
      </section>
    </div>
  );
}
