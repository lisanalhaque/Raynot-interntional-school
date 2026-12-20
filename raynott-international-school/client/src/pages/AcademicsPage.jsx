import { NavLink, useNavigate, useParams } from 'react-router-dom';
import { Accordion } from '../components/common/Accordion';
import { Card } from '../components/common/Card';
import { DataTable } from '../components/common/DataTable';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { Tabs } from '../components/common/Tabs';
import { ACADEMICS_DATA } from '../data/academicsData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './AcademicsPage.css';

export default function AcademicsPage() {
  const { programme = '' } = useParams();
  const navigate = useNavigate();

  useDocumentMeta({
    title: 'Academics',
    description: ACADEMICS_DATA.intro,
    path: programme ? `/academics/${programme}` : '/academics',
  });

  const isCalendarRoute = programme === 'calendar';
  const activeTabId = ACADEMICS_DATA.programmes.some((item) => item.id === programme)
    ? programme
    : ACADEMICS_DATA.programmes[0].id;

  const tabItems = ACADEMICS_DATA.programmes.map((item) => ({
    id: item.id,
    label: item.name,
    content: (
      <div className="academics-tab-panel">
        <span className="badge badge--navy">{item.grades}</span>
        <h3 className="academics-tab-panel__title">{item.name} Wing</h3>
        <p>{item.summary}</p>
        <div className="grid grid--2">
          <div>
            <h4>Curriculum &amp; Subjects</h4>
            <p className="text-muted">{item.curriculum}</p>
            <h4>Teaching Methodology</h4>
            <p className="text-muted">{item.pedagogy}</p>
          </div>
          <div>
            <h4>Class-wise Syllabus Focus</h4>
            <ul className="prose-list">
              {item.syllabusFocus.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    ),
  }));

  const accordionItems = ACADEMICS_DATA.programmes.map((item) => ({
    id: item.id,
    title: `${item.name} (${item.grades}) — Syllabus & Assessment Overview`,
    content: `${item.curriculum} Methodology: ${item.pedagogy}`,
  }));

  return (
    <div className="academics-page">
      <PageHero
        eyebrow="Academics"
        title={ACADEMICS_DATA.heading}
        subtitle={ACADEMICS_DATA.intro}
      />

      <section className="section">
        <div className="container">
          <nav className="subpage-nav" aria-label="Academic programmes">
            <NavLink
              to="/academics"
              end
              className={({ isActive }) =>
                `subpage-nav__link ${isActive ? 'subpage-nav__link--active' : ''}`
              }
            >
              All Programmes
            </NavLink>
            {ACADEMICS_DATA.programmes.map((item) => (
              <NavLink
                key={item.id}
                to={`/academics/${item.id}`}
                className={({ isActive }) =>
                  `subpage-nav__link ${isActive ? 'subpage-nav__link--active' : ''}`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <NavLink
              to="/academics/calendar"
              className={({ isActive }) =>
                `subpage-nav__link ${isActive ? 'subpage-nav__link--active' : ''}`
              }
            >
              Calendar &amp; Timetable
            </NavLink>
          </nav>

          {!isCalendarRoute && (
            <div className="academics-block">
              <SectionHeading
                eyebrow="Academic Wings"
                title="Programme Details by Wing"
                subtitle="Select a wing below to inspect curriculum details, syllabus focus, and assessment methodology."
              />
              <Tabs
                key={activeTabId}
                items={tabItems}
                initialId={activeTabId}
                onTabChange={(id) => navigate(`/academics/${id}`)}
              />
            </div>
          )}

          <div className="academics-block">
            <SectionHeading
              eyebrow="Academic Pillars"
              title="Curriculum, Assessment & Learning Support"
              subtitle="Comprehensive academic practices from foundational reading to competitive exam preparation."
            />
            <div className="grid grid--3">
              {ACADEMICS_DATA.features.map((feat) => (
                <Card key={feat.title} variant="accent">
                  <h3>{feat.title}</h3>
                  <p className="text-muted">{feat.detail}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="academics-block">
            <SectionHeading
              eyebrow="Quick Reference"
              title="Programme-wise Syllabus & Examination Summary"
            />
            <Accordion items={accordionItems} defaultOpenId={activeTabId} />
          </div>

          <div className="academics-block stack-lg">
            <div>
              <SectionHeading
                eyebrow="Schedules"
                title="Academic Calendar & Examination Schedule (2027–28)"
              />
              <DataTable
                caption="Annual Academic & Examination Calendar"
                columns={ACADEMICS_DATA.calendarColumns}
                rows={ACADEMICS_DATA.calendarRows}
              />
            </div>

            <div>
              <SectionHeading
                eyebrow="School Day"
                title="Daily Timetable"
              />
              <DataTable
                caption="Standard Daily Academic & Co-Curricular Schedule"
                columns={ACADEMICS_DATA.timetableColumns}
                rows={ACADEMICS_DATA.timetableRows}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
