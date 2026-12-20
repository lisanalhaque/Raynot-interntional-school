import { BookOpen, Bus, HeartPulse, Monitor, Shield, Utensils, Wrench } from 'lucide-react';
import { Card } from '../components/common/Card';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { CAMPUS_DATA } from '../data/campusData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './FacilitiesPage.css';

const FACILITY_ICONS = {
  transport: Bus,
  library: BookOpen,
  labs: Wrench,
  'smart-classrooms': Monitor,
  cafeteria: Utensils,
  'medical-room': HeartPulse,
  security: Shield,
};

export default function FacilitiesPage() {
  useDocumentMeta({
    title: 'Facilities',
    description:
      'Transport, central library, science labs, smart classrooms, hygienic cafeteria, medical room, and 24/7 campus security.',
    path: '/facilities',
  });

  return (
    <div className="facilities-page">
      <PageHero
        eyebrow="Campus Services"
        title="Student Support & Campus Facilities"
        subtitle="Thoughtful everyday systems that prioritise child safety, nutrition, curiosity, and seamless commuting."
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Essential Amenities"
            title="Every Detail Built Around Student Wellbeing"
          />
          <div className="grid grid--3">
            {CAMPUS_DATA.facilities.map((facility) => {
              const Icon = FACILITY_ICONS[facility.id] || Shield;
              return (
                <Card key={facility.id} variant="accent" className="facility-card">
                  <Icon className="facility-card__icon" size={28} aria-hidden="true" />
                  <h3>{facility.title}</h3>
                  <p className="text-muted">{facility.summary}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
