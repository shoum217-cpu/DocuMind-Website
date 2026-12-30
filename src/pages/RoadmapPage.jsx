import { ArrowLeft } from 'lucide-react';
import { ROADMAP_SECTIONS } from '../data/roadmap';
import { Link } from '../context/RouterContext';
import './SecondaryPage.css';

export function RoadmapPage() {
  return (
    <section className="secondary-page">
      <div className="container">
        <Link to="/" className="secondary-page__back">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to home
        </Link>

        <div className="secondary-page__header">
          <h1 className="secondary-page__title">What&apos;s next for DocuMind.</h1>
          <p className="secondary-page__lead">
            A transparent look at what is available now, what is actively being
            refined, and what is being explored.
          </p>
        </div>

        <div className="secondary-page__body">
          {ROADMAP_SECTIONS.map((section) => (
            <section key={section.id} className="secondary-card">
              <div className="secondary-card__top">
                <h2 className="secondary-card__title">{section.title}</h2>
              </div>
              <p className="secondary-card__subtitle">{section.subtitle}</p>
              <div className="secondary-card__group">
                <ul className="secondary-card__list">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
          ))}

          <p className="secondary-note">
            Roadmap items and priorities may change based on testing and student
            feedback. No future release dates are promised.
          </p>
        </div>
      </div>
    </section>
  );
}
export default RoadmapPage;
