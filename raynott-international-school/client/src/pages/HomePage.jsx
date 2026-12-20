import { Award, BookOpen, CheckCircle2, Compass, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { useRef } from 'react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Carousel } from '../components/common/Carousel';
import { RevealOnScroll } from '../components/common/RevealOnScroll';
import { SectionHeading } from '../components/common/SectionHeading';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { AchievementsCounterSection } from '../components/sections/AchievementsCounterSection';
import { ContactInfoSection } from '../components/sections/ContactInfoSection';
import { GalleryGrid } from '../components/sections/GalleryGrid';
import { HeroSection } from '../components/sections/HeroSection';
import { LeaderMessageSection } from '../components/sections/LeaderMessageSection';
import { NewsListSection } from '../components/sections/NewsListSection';
import { ABOUT_DATA } from '../data/aboutData';
import { ACADEMICS_DATA } from '../data/academicsData';
import { CAMPUS_DATA } from '../data/campusData';
import { HOME_DATA } from '../data/homeData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './HomePage.css';

const WHY_ICONS = [BookOpen, Sparkles, Compass, ShieldCheck];

export default function HomePage() {
  useDocumentMeta({
    title: '',
    description:
      'Raynott International School in Kochi offers CBSE K-12 education with modern infrastructure, robotics, athletics, and holistic student development.',
    path: '/',
  });

  const enquiryRef = useRef(null);

  const scrollToEnquiry = () => {
    enquiryRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home-page">
      <HeroSection onEnquireClick={scrollToEnquiry} />

      <section className="section">
        <div className="container home-split">
          <RevealOnScroll>
            <SectionHeading
              eyebrow={HOME_DATA.welcome.eyebrow}
              title={HOME_DATA.welcome.title}
              subtitle={HOME_DATA.welcome.description}
            />
            <ul className="prose-list home-list">
              {HOME_DATA.welcome.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="cluster">
              <Button to="/admissions" variant="primary">
                Explore Admissions
              </Button>
              <Button to="/admissions/visit" variant="outline">
                Book a Campus Visit
              </Button>
            </div>
          </RevealOnScroll>

          <figure className="media-frame">
            <img
              src={HOME_DATA.welcome.image.src}
              alt={HOME_DATA.welcome.image.alt}
              width={HOME_DATA.welcome.image.width}
              height={HOME_DATA.welcome.image.height}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section className="section section--subtle">
        <div className="container">
          <SectionHeading
            eyebrow={HOME_DATA.aboutPreview.eyebrow}
            title={HOME_DATA.aboutPreview.title}
            subtitle={HOME_DATA.aboutPreview.description}
            align="center"
          />
          <div className="grid grid--3">
            {HOME_DATA.aboutPreview.pillars.map((pillar) => (
              <Card key={pillar.label} variant="accent">
                <h3>{pillar.label}</h3>
                <p className="text-muted">{pillar.detail}</p>
              </Card>
            ))}
          </div>
          <div className="home-center-cta">
            <Button to="/about" variant="secondary">
              Discover Raynott International School
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container stack-lg">
          <SectionHeading
            eyebrow="Leadership Voices"
            title="Chairman's Message"
            subtitle="Guiding our school with integrity, purpose, and long-term educational vision."
          />
          <LeaderMessageSection message={ABOUT_DATA.messages.chairman} />

          <SectionHeading
            eyebrow="Academic Stewardship"
            title="Principal's Message"
            subtitle="Building joyful, disciplined, and supportive learning spaces every day."
          />
          <LeaderMessageSection message={ABOUT_DATA.messages.principal} reverse />
        </div>
      </section>

      <section className="section section--subtle">
        <div className="container">
          <SectionHeading
            eyebrow="Our Edge"
            title="Why Choose Our School"
            subtitle="Four foundational commitments that set a Raynott education apart."
            align="center"
          />
          <div className="grid grid--4">
            {HOME_DATA.whyChoose.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <Card key={item.title} variant="interactive" className="home-icon-card">
                  <Icon className="home-icon-card__icon" size={28} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p className="text-muted">{item.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Curriculum Pathways"
            title="Our Academic Programmes"
            subtitle="Structured progression from early childhood play to university readiness."
          />
          <div className="grid grid--3">
            {ACADEMICS_DATA.programmes.map((prog) => (
              <Card key={prog.id} variant="interactive">
                <span className="badge badge--navy">{prog.grades}</span>
                <h3 className="home-prog-title">{prog.name}</h3>
                <p className="text-muted">{prog.summary}</p>
                <Button to={`/academics/${prog.id}`} variant="outline" size="sm">
                  View Curriculum
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--subtle">
        <div className="container">
          <SectionHeading
            eyebrow="Campus Distinction"
            title="Our Special Features"
            subtitle="Thoughtful academic, technological, and wellness pillars supporting every child."
          />
          <div className="grid grid--3">
            {HOME_DATA.specialFeatures.map((feature) => (
              <Card key={feature} className="home-feature-item">
                <CheckCircle2 className="home-feature-item__icon" size={20} aria-hidden="true" />
                <span>{feature}</span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Built for Discovery"
            title="Modern Infrastructure"
            subtitle="Purpose-designed learning studios, laboratories, and knowledge hubs."
          />
          <div className="grid grid--3">
            {HOME_DATA.infrastructureHighlights.map((item) => (
              <Card key={item.title} variant="interactive" className="home-media-card">
                <img
                  src={item.image}
                  alt={item.alt}
                  width="700"
                  height="460"
                  loading="lazy"
                  decoding="async"
                  className="home-media-card__img"
                />
                <h3>{item.title}</h3>
                <p className="text-muted">{item.summary}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--subtle">
        <div className="container grid grid--2">
          <div>
            <SectionHeading
              eyebrow="Holistic Growth"
              title="Beyond Classroom Learning"
              subtitle="Student clubs, civic leadership, and performing arts."
            />
            <div className="stack-sm">
              {HOME_DATA.beyondClassroom.map((club) => (
                <Card key={club.title}>
                  <h3>{club.title}</h3>
                  <p className="text-muted">{club.description}</p>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Athletics & Wellness"
              title="Sports & Extracurricular Activities"
              subtitle="Developing teamwork, stamina, and sportsmanship on campus."
            />
            <Card variant="navy" className="home-sports-card">
              <div className="home-sports-card__head">
                <Trophy size={26} aria-hidden="true" />
                <h3>Championship Facilities</h3>
              </div>
              <ul className="home-sports-list">
                {HOME_DATA.sportsActivities.map((sport) => (
                  <li key={sport}>
                    <Award size={16} aria-hidden="true" />
                    <span>{sport}</span>
                  </li>
                ))}
              </ul>
              <Button to="/activities-events" variant="primary">
                Explore Activities &amp; Events
              </Button>
            </Card>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Campus Chronicle"
            title="Latest News & Events"
            subtitle="Recent circulars, academic expos, and student recognitions."
          />
          <NewsListSection limit={3} />
          <div className="home-center-cta">
            <Button to="/news" variant="outline">
              Read All News &amp; Circulars
            </Button>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container">
          <SectionHeading
            eyebrow="Measured Impact"
            title="Student Achievements"
            subtitle="Consistent academic excellence alongside regional and national laurels."
            align="center"
            light
          />
          <AchievementsCounterSection items={HOME_DATA.achievements} />
        </div>
      </section>

      <section className="section section--subtle">
        <div className="container">
          <SectionHeading
            eyebrow="Parent Voices"
            title="Parent Testimonials"
            subtitle="Hear from families across our Pre-Primary to Senior Secondary community."
            align="center"
          />
          <Carousel items={HOME_DATA.testimonials} label="Parent testimonials" />
        </div>
      </section>

      <section className="section" id="admission-enquiry" ref={enquiryRef}>
        <div className="container home-enquiry-wrap">
          <SectionHeading
            eyebrow="Admissions Desk"
            title="Admission Enquiry Form"
            subtitle="Have questions about eligibility, fees, or transport? Write to our admissions team."
            align="center"
          />
          <EnquiryForm />
        </div>
      </section>

      <section className="section section--subtle">
        <div className="container">
          <SectionHeading
            eyebrow="Campus Life in Frames"
            title="School Gallery"
            subtitle="Snapshots from laboratories, classrooms, athletics, and annual festivals."
          />
          <GalleryGrid items={CAMPUS_DATA.galleryItems.slice(0, 3)} showFilters={false} />
          <div className="home-center-cta">
            <Button to="/gallery" variant="secondary">
              View Full Gallery
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Visit or Reach Out"
            title="Contact Information"
            subtitle="We welcome parents and prospective families Monday through Saturday."
          />
          <ContactInfoSection />
        </div>
      </section>
    </div>
  );
}
