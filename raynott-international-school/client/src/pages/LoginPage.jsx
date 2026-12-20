import { PageHero } from '../components/common/PageHero';
import { PortalLoginForm } from '../components/forms/PortalLoginForm';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './LoginPage.css';

const ROLE_CONFIG = {
  parent: {
    title: 'Parent Login',
    subtitle: 'Access attendance alerts, fee receipts, circulars, and admission updates.',
    roleLabel: 'Parent',
    emailPlaceholder: 'parent@example.com',
    path: '/login/parent',
  },
  student: {
    title: 'Student Login',
    subtitle: 'View assignments, class timetables, digital library access, and term results.',
    roleLabel: 'Student',
    emailPlaceholder: 'student@raynottschool.edu.in',
    path: '/login/student',
  },
  staff: {
    title: 'Staff Login',
    subtitle: 'Faculty attendance, lesson planning, grading registers, and internal circulars.',
    roleLabel: 'Staff',
    emailPlaceholder: 'faculty@raynottschool.edu.in',
    path: '/login/staff',
  },
  admin: {
    title: 'Admin Login',
    subtitle:
      'Secure administrator sign-in to review admission applications, enquiries, campus visits, messages, and staff accounts.',
    roleLabel: 'Admin',
    emailPlaceholder: 'admin@raynottschool.edu.in',
    path: '/login/admin',
  },
};

export default function LoginPage({ role = 'parent' }) {
  const config = ROLE_CONFIG[role] || ROLE_CONFIG.parent;

  useDocumentMeta({
    title: config.title,
    description: config.subtitle,
    path: config.path,
  });

  return (
    <div className="login-page">
      <PageHero
        eyebrow="School ERP Portal"
        title={config.title}
        subtitle={config.subtitle}
      />

      <section className="section">
        <div className="container">
          <PortalLoginForm
            key={role}
            role={role}
            roleLabel={config.roleLabel}
            emailPlaceholder={config.emailPlaceholder}
          />
        </div>
      </section>
    </div>
  );
}
