import { useState } from 'react';
import { motion } from 'motion/react';
import { TECHNOLOGIES } from '../data/technologies';
import './TechStack.css';

export function TechStack() {
  const [activeId, setActiveId] = useState(null);
  const activeTech = TECHNOLOGIES.find((t) => t.id === activeId);

  return (
    <section className="tech" aria-labelledby="tech-heading">
      <div className="container">
        <div className="tech__header">
          <h2 id="tech-heading" className="section-heading">
            Built with modern technologies.
          </h2>
          <p className="section-subcopy">
            A local-first architecture combining desktop software, document
            retrieval and locally running AI models.
          </p>
        </div>

        <div className="tech__grid" role="list" aria-label="Technologies used in DocuMind">
          {TECHNOLOGIES.map((tech, idx) => {
            const isActive = activeId === tech.id;
            return (
              <motion.button
                key={tech.id}
                type="button"
                role="listitem"
                className={`tech__item${isActive ? ' is-active' : ''}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.36, delay: idx * 0.03 }}
                onMouseEnter={() => setActiveId(tech.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(tech.id)}
                onBlur={() => setActiveId(null)}
              >
                <span className="tech__name">{tech.name}</span>
                <span className="tech__role">{tech.role}</span>
              </motion.button>
            );
          })}
        </div>

        <p className="tech__hint" aria-live="polite">
          {activeTech
            ? `${activeTech.name} — ${activeTech.role}`
            : 'Hover or focus a technology to view its role in DocuMind.'}
        </p>
      </div>
    </section>
  );
}
