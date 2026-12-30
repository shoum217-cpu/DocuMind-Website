import { RELEASE_CONFIG } from '../config/release';
import { Link } from '../context/RouterContext';
import { BrandLogo } from './BrandLogo';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          <Link to="/" className="footer__brand" aria-label="Back to top">
            <BrandLogo size="footer" />
          </Link>
          <span className="footer__tagline">{RELEASE_CONFIG.tagline}</span>
        </div>

        <nav className="footer__groups" aria-label="Footer navigation">
          <div className="footer__group">
            <span className="footer__group-title">Product</span>
            <Link to="/changelog">Changelog</Link>
            <Link to="/roadmap">Roadmap</Link>
            <Link to="/privacy">Privacy</Link>
          </div>

          <div className="footer__group">
            <span className="footer__group-title">Feedback</span>
            <a
              href={RELEASE_CONFIG.githubBugUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Report a bug
            </a>
            <a
              href={RELEASE_CONFIG.githubFeatureUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Request a feature
            </a>
            <a
              href={RELEASE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub repository
            </a>
          </div>

          <div className="footer__group">
            <span className="footer__group-title">Developer</span>
            <a
              href={RELEASE_CONFIG.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Developer portfolio
            </a>
            <a
              href={RELEASE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </nav>
      </div>

      <div className="container footer__bottom">
        <span>Built by {RELEASE_CONFIG.developerName}</span>
        <span>
          Copyright &copy; {year} {RELEASE_CONFIG.developerName}
        </span>
      </div>
    </footer>
  );
}
