import { ArrowLeft } from 'lucide-react';
import { Link } from '../context/RouterContext';
import './SecondaryPage.css';

const PRIVACY_SECTIONS = [
  {
    title: 'This promotional website',
    items: [
      'This website does not use authentication, databases, analytics, tracking scripts, or advertising cookies.',
      'Your selected light or dark theme preference is stored locally in your browser using localStorage.',
      'All interactive demos on this site (quiz, flashcards, RAG visualization, offline simulation, and download calculator) run locally in your browser using sample data.',
      'The hosting provider (such as Vercel) may process ordinary HTTP request metadata like IP address and user agent when serving pages and media assets.',
    ],
  },
  {
    title: 'Desktop application: local data & accounts',
    items: [
      'DocuMind stores user accounts, uploaded documents, images, generated study materials, and conversation history locally on your Windows machine using local MongoDB storage.',
      'Local account passwords are stored using password hashing rather than plain text.',
      'Accounts are specific to each installation. There is currently no automatic cross-device synchronization.',
      'Users can manage or remove local items within the desktop application where supported.',
    ],
  },
  {
    title: 'Local AI processing & initial internet access',
    items: [
      'After initial setup, AI inference runs locally through Ollama on your computer rather than sending prompts to a cloud AI API.',
      'An internet connection is required during first-time setup to download dependencies and AI model weights (approximately 2.8 GB core, plus ~3.2 GB optional vision model).',
      'Third-party software dependencies installed on your machine (such as MongoDB and Ollama) operate under their own respective licenses and behaviors.',
    ],
  },
];

export function PrivacyPage() {
  return (
    <section className="secondary-page">
      <div className="container">
        <Link to="/" className="secondary-page__back">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to home
        </Link>

        <div className="secondary-page__header">
          <h1 className="secondary-page__title">Privacy</h1>
          <p className="secondary-page__lead">
            A clear, factual overview of how data is handled by this promotional
            website and the DocuMind desktop application.
          </p>
        </div>

        <div className="secondary-page__body">
          {PRIVACY_SECTIONS.map((section) => (
            <section key={section.title} className="secondary-card">
              <h2 className="secondary-card__title">{section.title}</h2>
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
            DocuMind does not make claims of end-to-end encryption, regulatory
            certifications, or absolute security. Because data is stored locally
            on your Windows computer, device-level security remains important.
          </p>
        </div>
      </div>
    </section>
  );
}
export default PrivacyPage;
