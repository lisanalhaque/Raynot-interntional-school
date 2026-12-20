import { useEffect, useState } from 'react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { DataTable } from '../components/common/DataTable';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { ADMISSIONS_DATA } from '../data/admissionsData';
import { PORTALS_DATA } from '../data/portalsData';
import { useAuth } from '../hooks/useAuth';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { schoolApi } from '../services/schoolApi';
import { formatDisplayDate } from '../utils/formatters';
import './ParentCornerPage.css';

export default function ParentCornerPage() {
  useDocumentMeta({
    title: 'Parent Corner',
    description:
      'Circulars, PTM schedule, fee guidelines, and parent ERP portal access for Raynott International School families.',
    path: '/parent-corner',
  });

  const { user, token, isAuthenticated, logout } = useAuth();
  const [portalData, setPortalData] = useState(null);

  const canLoadParentPortal =
    isAuthenticated && (user?.role === 'parent' || user?.role === 'admin');

  useEffect(() => {
    if (!canLoadParentPortal) {
      setPortalData(null);
      return undefined;
    }

    let active = true;
    schoolApi
      .getParentPortal(token)
      .then((res) => {
        if (active) setPortalData(res.data);
      })
      .catch(() => {
        if (active) setPortalData(null);
      });

    return () => {
      active = false;
    };
  }, [canLoadParentPortal, token]);

  return (
    <div className="parent-corner-page">
      <PageHero
        eyebrow="Family Partnership"
        title="Parent Corner"
        subtitle="Circulars, Parent-Teacher Meeting schedules, fee remittance details, and direct ERP access."
      >
        {isAuthenticated ? (
          <Button type="button" variant="primary" onClick={logout}>
            Sign Out ({user?.name})
          </Button>
        ) : (
          <Button to="/login/parent" variant="primary">
            Parent ERP Login
          </Button>
        )}
        <Button to="/pay-fees" variant="outline-light">
          Pay School Fees
        </Button>
      </PageHero>

      <section className="section">
        <div className="container stack-lg">
          {canLoadParentPortal && portalData && (
            <div>
              <SectionHeading
                eyebrow="Authenticated Family Account"
                title={`Welcome, ${portalData.user?.name || user?.name}`}
                subtitle="Your submitted admission applications and enquiries linked to this email."
              />
              <div className="grid grid--2">
                <Card variant="navy">
                  <h3>Your Admission Applications</h3>
                  {portalData.applications?.length > 0 ? (
                    <ul className="prose-list">
                      {portalData.applications.map((app) => (
                        <li key={app.applicationNumber}>
                          <strong>{app.applicationNumber}</strong> &mdash; {app.student?.fullName} (
                          {app.student?.classApplyingFor}): <strong>{app.status}</strong>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No online applications found under {portalData.user?.email}.</p>
                  )}
                </Card>

                <Card variant="accent">
                  <h3>Your Recent Enquiries</h3>
                  {portalData.enquiries?.length > 0 ? (
                    <ul className="prose-list">
                      {portalData.enquiries.map((enq, idx) => (
                        <li key={idx}>
                          {enq.studentName} ({enq.classApplyingFor}) &mdash;{' '}
                          {formatDisplayDate(enq.createdAt)}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted">No enquiries submitted under {portalData.user?.email}.</p>
                  )}
                </Card>
              </div>
            </div>
          )}

          <div>
            <SectionHeading eyebrow="Notice Board" title="Recent Parent Circulars" />
            <div className="grid grid--2">
              {PORTALS_DATA.circulars.map((cir) => (
                <Card key={cir.code} variant="accent">
                  <div className="parent-cir__meta">
                    <span className="badge badge--navy">{cir.code}</span>
                    <span className="text-muted">{cir.date}</span>
                  </div>
                  <h3 className="parent-cir__title">{cir.title}</h3>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Meetings" title="Upcoming PTM Schedule" />
            <DataTable
              caption="Term Parent-Teacher Meeting Schedule"
              columns={PORTALS_DATA.ptmColumns}
              rows={PORTALS_DATA.ptmRows}
            />
          </div>

          <div>
            <SectionHeading eyebrow="Fee Information" title="Annual Fee Schedule" />
            <DataTable
              caption="Fee Structure Overview (2027–28)"
              columns={ADMISSIONS_DATA.feeColumns}
              rows={ADMISSIONS_DATA.feeRows}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
