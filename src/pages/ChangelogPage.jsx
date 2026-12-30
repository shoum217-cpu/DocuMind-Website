import { ArrowLeft } from 'lucide-react';
import { CHANGELOG_ENTRIES } from '../data/changelog';
import { RELEASE_CONFIG } from '../config/release';
import { Link } from '../context/RouterContext';
import { DownloadLink } from '../components/DownloadLink';
import './SecondaryPage.css';

export function ChangelogPage() {
  return (
    <section className="secondary-page">
      <div className="container">
        <Link to="/" className="secondary-page__back">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to home
        </Link>

        <div className="secondary-page__header">
          <h1 className="secondary-page__title">Changelog</h1>
          <p className="secondary-page__lead">
            Official release notes for DocuMind.
          </p>
        </div>

        <div className="secondary-page__body">
          {CHANGELOG_ENTRIES.map((entry) => (
            <article key={entry.version} className="secondary-card">
              <div className="secondary-card__top">
                <h2 className="secondary-card__title">{entry.version}</h2>
                <span className="secondary-card__badge">
                  {entry.status}
                  {entry.date ? ` · ${entry.date}` : ''}
                </span>
              </div>

              <p className="secondary-card__subtitle">{entry.summary}</p>

              <div className="secondary-card__group">
                <h3>New features</h3>
                <ul className="secondary-card__list">
                  {entry.features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="secondary-card__group">
                <h3>Improvements</h3>
                <ul className="secondary-card__list">
                  {entry.improvements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="secondary-card__group">
                <h3>Known limitations</h3>
                <ul className="secondary-card__list">
                  {entry.limitations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="secondary-card__group">
                <DownloadLink className="btn btn-primary btn-sm">
                  Download {entry.version} ({RELEASE_CONFIG.installerSize})
                </DownloadLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default ChangelogPage;
