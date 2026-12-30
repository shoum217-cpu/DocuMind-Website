import { motion } from 'motion/react';
import { ArrowUpRight, Github, Globe, Linkedin } from 'lucide-react';
import { RELEASE_CONFIG } from '../config/release';
import './DeveloperSection.css';

export function DeveloperSection() {
  return (
    <section className="developer" aria-labelledby="developer-heading">
      <div className="container">
        <motion.div
          className="developer__card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="developer__eyebrow">Meet the developer</span>
          <h2 id="developer-heading" className="developer__title">
            Built by {RELEASE_CONFIG.developerName}.
          </h2>
          <p className="developer__bio">
            I&apos;m a Computer Science and Engineering student at Manipal
            Institute of Technology, Bengaluru, interested in artificial
            intelligence, backend engineering and full-stack development.
          </p>
          <p className="developer__bio">
            I built DocuMind to give students a practical way to study with AI
            while keeping their documents and conversations on their own
            devices.
          </p>

          <div className="developer__links">
            <a
              href={RELEASE_CONFIG.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="developer__link"
            >
              <Globe size={15} strokeWidth={1.8} aria-hidden="true" />
              Portfolio
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={RELEASE_CONFIG.developerGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="developer__link"
            >
              <Github size={15} strokeWidth={1.8} aria-hidden="true" />
              GitHub
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={RELEASE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="developer__link"
            >
              <Linkedin size={15} strokeWidth={1.8} aria-hidden="true" />
              LinkedIn
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
