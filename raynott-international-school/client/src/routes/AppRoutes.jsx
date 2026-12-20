import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ProtectedRoute } from '../components/common/ProtectedRoute';

const HomePage = lazy(() => import('../pages/HomePage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const AcademicsPage = lazy(() => import('../pages/AcademicsPage'));
const AdmissionsPage = lazy(() => import('../pages/AdmissionsPage'));
const InfrastructurePage = lazy(() => import('../pages/InfrastructurePage'));
const FacilitiesPage = lazy(() => import('../pages/FacilitiesPage'));
const StudentLifePage = lazy(() => import('../pages/StudentLifePage'));
const ActivitiesEventsPage = lazy(() => import('../pages/ActivitiesEventsPage'));
const GalleryPage = lazy(() => import('../pages/GalleryPage'));
const NewsUpdatesPage = lazy(() => import('../pages/NewsUpdatesPage'));
const ParentCornerPage = lazy(() => import('../pages/ParentCornerPage'));
const StudentCornerPage = lazy(() => import('../pages/StudentCornerPage'));
const StaffPortalPage = lazy(() => import('../pages/StaffPortalPage'));
const CareersPage = lazy(() => import('../pages/CareersPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const PayFeesPage = lazy(() => import('../pages/PayFeesPage'));
const LoginPage = lazy(() => import('../pages/LoginPage'));
const RegisterPage = lazy(() => import('../pages/RegisterPage'));
const AdminDashboardPage = lazy(() => import('../pages/AdminDashboardPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const RouteFallback = () => (
  <div className="container section" aria-live="polite">
    <p className="text-muted">Loading page...</p>
  </div>
);

export const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/:section" element={<AboutPage />} />
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/academics/:programme" element={<AcademicsPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/admissions/:section" element={<AdmissionsPage />} />
          <Route path="/infrastructure" element={<InfrastructurePage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/student-life" element={<StudentLifePage />} />
          <Route path="/activities-events" element={<ActivitiesEventsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/news" element={<NewsUpdatesPage />} />
          <Route path="/parent-corner" element={<ParentCornerPage />} />
          <Route path="/student-corner" element={<StudentCornerPage />} />
          <Route
            path="/staff-portal"
            element={
              <ProtectedRoute allowedRoles={['staff', 'admin']} loginPath="/login/staff">
                <StaffPortalPage />
              </ProtectedRoute>
            }
          />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/pay-fees" element={<PayFeesPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login/parent" element={<LoginPage role="parent" />} />
          <Route path="/login/student" element={<LoginPage role="student" />} />
          <Route path="/login/staff" element={<LoginPage role="staff" />} />
          <Route path="/login/admin" element={<LoginPage role="admin" />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin']} loginPath="/login/admin">
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
};
