import { Button } from '../components/common/Button';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './NotFoundPage.css';

export default function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found on Raynott International School website.',
    path: '/404',
  });

  return (
    <section className="section not-found">
      <div className="container not-found__box">
        <span className="badge">404 Error</span>
        <h1>Page Not Found</h1>
        <p className="text-muted">
          The page you are looking for may have moved or does not exist. Use the links below to
          continue exploring Raynott International School.
        </p>
        <div className="cluster not-found__actions">
          <Button to="/" variant="primary">
            Back to Home
          </Button>
          <Button to="/admissions" variant="outline">
            Admissions
          </Button>
          <Button to="/contact" variant="secondary">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
