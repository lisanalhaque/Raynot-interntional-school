import { ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { DataTable } from '../components/common/DataTable';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { ACADEMICS_DATA } from '../data/academicsData';
import { PORTALS_DATA } from '../data/portalsData';
import { useAuth } from '../hooks/useAuth';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { schoolApi } from '../services/schoolApi';
import './StudentCornerPage.css';

export default function StudentCornerPage() {
  useDocumentMeta({
    title: 'Student Corner',
    description:
      'Daily timetable, assignments, exam results portal access, and curated e-learning links for Raynott students.',
    path: '/student-corner',
  });

  const { user, token, isAuthenticated, logout } = useAuth();
  const [portalData, setPortalData] = useState(null);

  const canLoadStudentPortal =
    isAuthenticated && (user?.role === 'student' || user?.role === 'admin');

  useEffect(() => {
    if (!canLoadStudentPortal) {
      setPortalData(null);
      return undefined;
    }

    let active = true;
    schoolApi
      .getStudentPortal(token)
      .then((res) => {
        if (active) setPortalData(res.data);
      })
      .catch(() => {
        if (active) setPortalData(null);
      });

    return () => {
      active = false;
    };
  }, [canLoadStudentPortal, token]);

  const assignments = portalData?.upcomingAssessments || PORTALS_DATA.studentAssignments;

  return (
    <div className="student-corner-page">
      <PageHero
        eyebrow="Learner Hub"
        title="Student Corner"
        subtitle="Access your daily timetable, current assignment reminders, assessment portal, and curated e-learning libraries."
      >
        {isAuthenticated ? (
          <Button type="button" variant="primary" onClick={logout}>
            Sign Out ({user?.name})
          </Button>
        ) : (
          <Button to="/login/student" variant="primary">
            Student Portal Login
          </Button>
        )}
      </PageHero>

      <section className="section">
        <div className="container stack-lg">
          {canLoadStudentPortal && portalData && (
            <Card variant="navy">
              <span className="badge">Authenticated Student Session</span>
              <h2 style={{ marginTop: '0.75rem' }}>
                Welcome, {portalData.user?.name || user?.name}
              </h2>
              <p style={{ marginBottom: 0 }}>
                Signed in as <strong>{portalData.user?.email}</strong>
                {portalData.user?.portalId ? ` (ID: ${portalData.user.portalId})` : ''}.
              </p>
            </Card>
          )}

          <div>
            <SectionHeading eyebrow="Daily Routine" title="Standard School Timetable" />
            <DataTable
              caption="Student Daily Bell & Study Schedule"
              columns={ACADEMICS_DATA.timetableColumns}
              rows={ACADEMICS_DATA.timetableRows}
            />
          </div>

          <div className="grid grid--2">
            <div>
              <SectionHeading
                eyebrow="Submissions"
                title={canLoadStudentPortal ? 'Your Upcoming Assignments' : 'Sample Term Assignments'}
              />
              <div className="stack-sm">
                {assignments.map((task) => (
                  <Card key={task.title} variant="accent">
                    <span className="badge badge--navy">{task.subject}</span>
                    <h3 className="student-task__title">{task.title}</h3>
                    <p className="text-muted student-task__due">Due: {task.due}</p>
                  </Card>
                ))}
              </div>
            </div>

            <div className="stack-md">
              <div>
                <SectionHeading
                  eyebrow="Report Cards"
                  title="Results & Progress Tracking"
                  subtitle="Term grades and formative portfolios are published via the authenticated Student ERP."
                />
                <Card variant="navy">
                  <h3>Term Assessment Portal</h3>
                  <p>
                    Sign in with your Student credentials to access verified marks statements,
                    attendance logs, and teacher feedback.
                  </p>
                  {!isAuthenticated && (
                    <Button to="/login/student" variant="primary">
                      Open Student ERP
                    </Button>
                  )}
                </Card>
              </div>

              <div>
                <SectionHeading eyebrow="Digital Library" title="Curated E-Learning Links" />
                <Card>
                  <ul className="student-elearning-list">
                    {PORTALS_DATA.eLearningResources.map((res) => (
                      <li key={res.url}>
                        <a href={res.url} target="_blank" rel="noopener noreferrer">
                          <span>{res.title}</span>
                          <ExternalLink size={15} aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
