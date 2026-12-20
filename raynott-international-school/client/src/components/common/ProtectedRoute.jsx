import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Button } from './Button';
import { Card } from './Card';

export const ProtectedRoute = ({ allowedRoles = [], loginPath = '/login/parent', children }) => {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="container section" aria-live="polite">
        <p className="text-muted">Verifying your session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={loginPath} state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: '580px' }}>
          <Card variant="accent">
            <span className="badge">403 Forbidden</span>
            <h1 style={{ marginTop: '0.75rem' }}>Access Denied</h1>
            <p className="text-muted">
              You are signed in as <strong>{user.role}</strong>, which does not have permission to
              view this page.
            </p>
            <div className="cluster">
              <Button to="/" variant="primary">
                Go to Home
              </Button>
              <Button type="button" variant="outline" onClick={logout}>
                Sign Out
              </Button>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  return children;
};
