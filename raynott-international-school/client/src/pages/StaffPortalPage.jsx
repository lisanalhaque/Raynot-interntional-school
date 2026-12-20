import { useEffect, useState } from 'react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { StatusAlert } from '../components/common/StatusAlert';
import { useAuth } from '../hooks/useAuth';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { schoolApi } from '../services/schoolApi';
import './StaffPortalPage.css';

export default function StaffPortalPage() {
  useDocumentMeta({
    title: 'Staff Portal',
    description: 'Authenticated faculty workspace for Raynott International School staff.',
    path: '/staff-portal',
  });

  const { user, token, logout } = useAuth();
  const [portalData, setPortalData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    schoolApi
      .getStaffPortal(token)
      .then((res) => {
        if (active) setPortalData(res.data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      });
    return () => {
      active = false;
    };
  }, [token]);

  return (
    <div className="staff-portal-page">
      <PageHero
        eyebrow="Faculty Workspace"
        title={`Welcome, ${user?.name || 'Faculty Member'}`}
        subtitle="Authenticated staff portal for internal circulars and academic notices."
      >
        {user?.role === 'admin' && (
          <Button to="/admin/dashboard" variant="primary">
            Open Admin Dashboard
          </Button>
        )}
        <Button type="button" variant="outline-light" onClick={logout}>
          Sign Out
        </Button>
      </PageHero>

      <section className="section">
        <div className="container stack-lg">
          <StatusAlert type="error" message={error} />

          <div>
            <SectionHeading eyebrow="Internal Bulletins" title="Faculty & Department Notices" />
            <div className="grid grid--2">
              {(portalData?.staffNotices || []).map((notice) => (
                <Card key={notice.code} variant="accent">
                  <div className="staff-notice__meta">
                    <span className="badge badge--navy">{notice.code}</span>
                    <span className="text-muted">{notice.date}</span>
                  </div>
                  <h3 className="staff-notice__title">{notice.title}</h3>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
