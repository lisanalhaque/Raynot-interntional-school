import { Download, PhoneCall } from 'lucide-react';
import { NavLink, useParams } from 'react-router-dom';
import { Accordion } from '../components/common/Accordion';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { DataTable } from '../components/common/DataTable';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { Timeline } from '../components/common/Timeline';
import { AdmissionStatusTracker } from '../components/forms/AdmissionStatusTracker';
import { CampusVisitForm } from '../components/forms/CampusVisitForm';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { OnlineAdmissionForm } from '../components/forms/OnlineAdmissionForm';
import { ADMISSIONS_DATA } from '../data/admissionsData';
import { SCHOOL_INFO } from '../data/schoolInfo';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './AdmissionsPage.css';

const ADMISSION_SUBPAGES = [
  { key: '', label: 'Overview', to: '/admissions' },
  { key: 'procedure', label: 'Procedure & Eligibility', to: '/admissions/procedure' },
  { key: 'fees-documents', label: 'Fee Structure & Documents', to: '/admissions/fees-documents' },
  { key: 'online-form', label: 'Online Admission Form', to: '/admissions/online-form' },
  { key: 'status', label: 'Track Status', to: '/admissions/status' },
  { key: 'visit', label: 'Campus Visit & Helpdesk', to: '/admissions/visit' },
];

export default function AdmissionsPage() {
  const { section = '' } = useParams();

  useDocumentMeta({
    title: 'Admissions',
    description: ADMISSIONS_DATA.subtext,
    path: section ? `/admissions/${section}` : '/admissions',
  });

  const handleDownloadProspectus = () => {
    const blob = new Blob([ADMISSIONS_DATA.prospectusText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Raynott-International-School-Prospectus-2027-28.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const showAll = !section;

  return (
    <div className="admissions-page">
      <PageHero
        eyebrow="Admission Open 2027–28"
        title={ADMISSIONS_DATA.heading}
        subtitle={ADMISSIONS_DATA.subtext}
      >
        <Button to="/admissions/online-form" variant="primary" size="lg">
          Apply Online Now
        </Button>
        <Button type="button" variant="outline-light" size="lg" onClick={handleDownloadProspectus}>
          <Download size={18} aria-hidden="true" /> Download School Prospectus
        </Button>
      </PageHero>

      <section className="section">
        <div className="container">
          <nav className="subpage-nav" aria-label="Admissions sections">
            {ADMISSION_SUBPAGES.map((tab) => (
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

          {(showAll || section === 'procedure') && (
            <div className="admissions-block stack-lg">
              <div>
                <SectionHeading
                  eyebrow="4 Simple Steps"
                  title="Admission Procedure"
                />
                <Timeline items={ADMISSIONS_DATA.procedureSteps} />
              </div>

              <div className="grid grid--2">
                <Card variant="accent">
                  <h3>Eligibility Criteria</h3>
                  <ul className="prose-list">
                    {ADMISSIONS_DATA.eligibilityCriteria.map((rule) => (
                      <li key={rule}>{rule}</li>
                    ))}
                  </ul>
                </Card>
                <DataTable
                  caption="Age Criteria & Class-wise Admissions"
                  columns={ADMISSIONS_DATA.ageCriteriaColumns}
                  rows={ADMISSIONS_DATA.ageCriteriaRows}
                />
              </div>
            </div>
          )}

          {(showAll || section === 'fees-documents') && (
            <div className="admissions-block stack-lg">
              <DataTable
                caption="Fee Structure (Academic Year 2027–28)"
                columns={ADMISSIONS_DATA.feeColumns}
                rows={ADMISSIONS_DATA.feeRows}
              />

              <Card>
                <h3>Required Documents</h3>
                <ul className="prose-list">
                  {ADMISSIONS_DATA.requiredDocuments.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>
              </Card>
            </div>
          )}

          {(showAll || section === 'online-form') && (
            <div className="admissions-block">
              <SectionHeading
                eyebrow="Multi-Step Application"
                title="Online Admission Form"
                subtitle="Complete all five steps and review your details to generate an application number."
              />
              <OnlineAdmissionForm />
            </div>
          )}

          {(showAll || section === 'status') && (
            <div className="admissions-block grid grid--2">
              <div>
                <SectionHeading
                  eyebrow="Application Lookup"
                  title="Admission Status Tracking"
                  subtitle="Enter your application number to check the current review stage."
                />
                <AdmissionStatusTracker />
              </div>
              <div>
                <SectionHeading
                  eyebrow="Questions?"
                  title="Admission Enquiry"
                  subtitle="Request a callback from our admissions counsellor."
                />
                <EnquiryForm />
              </div>
            </div>
          )}

          {(showAll || section === 'visit') && (
            <div className="admissions-block stack-lg">
              <div>
                <SectionHeading
                  eyebrow="Experience Our Campus"
                  title="Book a Campus Visit & Schedule an Appointment"
                  subtitle="Meet our faculty, tour the classrooms and laboratories, and discuss stream options."
                />
                <CampusVisitForm />
              </div>

              <Card variant="navy" className="admissions-helpdesk">
                <div className="admissions-helpdesk__row">
                  <PhoneCall size={24} aria-hidden="true" />
                  <div>
                    <h3>Admission Helpdesk</h3>
                    <p>
                      Call {SCHOOL_INFO.admissionsPhone} or write to{' '}
                      <a href={`mailto:${SCHOOL_INFO.admissionsEmail}`}>
                        {SCHOOL_INFO.admissionsEmail}
                      </a>{' '}
                      ({SCHOOL_INFO.workingHours}).
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {showAll && (
            <div className="admissions-block">
              <SectionHeading
                eyebrow="Helpful Answers"
                title="Admission FAQs"
              />
              <Accordion items={ADMISSIONS_DATA.faqs} defaultOpenId="faq-1" />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
