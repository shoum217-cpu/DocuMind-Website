import { ArrowLeft } from 'lucide-react';
import { Link } from '../context/RouterContext';
import './SecondaryPage.css';

export function NotFoundPage() {
  return (
    <section className="secondary-page">
      <div className="container">
        <div className="secondary-page__header">
          <h1 className="secondary-page__title">Page not found.</h1>
          <p className="secondary-page__lead">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved.
          </p>
          <div style={{ marginTop: '1.75rem' }}>
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export default NotFoundPage;
