import { NavLink, useParams } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { Timeline } from '../components/common/Timeline';
import { LeaderMessageSection } from '../components/sections/LeaderMessageSection';
import { ABOUT_DATA } from '../data/aboutData';
import { HOME_DATA } from '../data/homeData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './AboutPage.css';

const ABOUT_SUBPAGES = [
  { key: '', label: 'Overview', to: '/about' },
  { key: 'history', label: 'Our History', to: '/about/history' },
  { key: 'vision-mission', label: 'Vision & Mission', to: '/about/vision-mission' },
  { key: 'values-philosophy', label: 'Core Values & Philosophy', to: '/about/values-philosophy' },
  { key: 'messages', label: 'Leadership Messages', to: '/about/messages' },
  { key: 'leadership', label: 'Management & Leadership', to: '/about/leadership' },
  { key: 'achievements', label: 'Achievements & Why Us', to: '/about/achievements' },
];

export default function AboutPage() {
  const { section = '' } = useParams();

  useDocumentMeta({
    title: 'About Us',
    description: ABOUT_DATA.intro,
    path: section ? `/about/${section}` : '/about',
  });

  const showAll = !section;

  return (
    <div className="about-page">
      <PageHero
        eyebrow="About Us"
        title={ABOUT_DATA.heading}
        subtitle={ABOUT_DATA.intro}
      />

      <section className="section">
        <div className="container">
          <nav className="subpage-nav" aria-label="About Us sections">
            {ABOUT_SUBPAGES.map((tab) => (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.key === ''}
                className={({ isActive }) =>
                  `subpage-nav__link ${isActive ? 'subpage-nav__link--active' : ''}`
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>

          {(showAll || section === 'vision-mission') && (
            <div className="about-block">
              <SectionHeading
                eyebrow="Guiding Purpose"
                title="Our Vision & Our Mission"
              />
              <div className="grid grid--2">
                <Card variant="navy">
                  <h3>Our Vision</h3>
                  <p>{ABOUT_DATA.vision}</p>
                </Card>
                <Card variant="accent">
                  <h3>Our Mission</h3>
                  <p className="text-muted">{ABOUT_DATA.mission}</p>
                </Card>
              </div>
            </div>
          )}

          {(showAll || section === 'history') && (
            <div className="about-block">
              <SectionHeading
                eyebrow="Heritage Since 2008"
                title="Our History"
                subtitle="Key milestones in Raynott International School’s growth."
              />
              <Timeline items={ABOUT_DATA.historyTimeline} />
            </div>
          )}

          {(showAll || section === 'values-philosophy') && (
            <div className="about-block">
              <SectionHeading
                eyebrow="Ethos"
                title="Our Core Values & Educational Philosophy"
                subtitle={ABOUT_DATA.philosophy}
              />
              <div className="grid grid--4">
                {ABOUT_DATA.coreValues.map((value) => (
                  <Card key={value.title} variant="accent">
                    <h3>{value.title}</h3>
                    <p className="text-muted">{value.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {(showAll || section === 'messages') && (
            <div className="about-block stack-lg">
              <SectionHeading
                eyebrow="Words of Inspiration"
                title="Chairman, Director & Principal Messages"
              />
              <LeaderMessageSection message={ABOUT_DATA.messages.chairman} />
              <LeaderMessageSection message={ABOUT_DATA.messages.director} reverse />
              <LeaderMessageSection message={ABOUT_DATA.messages.principal} />
            </div>
          )}

          {(showAll || section === 'leadership') && (
            <div className="about-block stack-lg">
              <div>
                <SectionHeading eyebrow="Governance" title="Management Team" />
                <div className="grid grid--3">
                  {ABOUT_DATA.managementTeam.map((member) => (
                    <Card key={member.name}>
                      <span className="badge badge--navy">{member.role}</span>
                      <h3 className="about-member-name">{member.name}</h3>
                      <p className="text-muted">{member.credential}</p>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <SectionHeading eyebrow="Academic Heads" title="School Leadership" />
                <div className="grid grid--4">
                  {ABOUT_DATA.schoolLeadership.map((leader) => (
                    <Card key={leader.name} variant="accent">
                      <span className="badge">{leader.role}</span>
                      <h3 className="about-member-name">{leader.name}</h3>
                      <p className="text-muted">{leader.area}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

          {(showAll || section === 'achievements') && (
            <div className="about-block stack-lg">
              <div>
                <SectionHeading eyebrow="Recognition" title="Our Achievements" />
                <Card>
                  <ul className="prose-list">
                    {ABOUT_DATA.achievementsList.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
              </div>

              <div>
                <SectionHeading eyebrow="Our Promise" title="Why Choose Us" />
                <div className="grid grid--2">
                  {HOME_DATA.whyChoose.map((item) => (
                    <Card key={item.title} variant="interactive">
                      <h3>{item.title}</h3>
                      <p className="text-muted">{item.description}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
