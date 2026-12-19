import { useState } from 'react';
import SpotlightSection from './SpotlightSection';

const categories = ['All', 'Frontend', 'Backend', 'Data & DevOps'];

const skillGroups = [
  {
    category: 'Frontend',
    title: 'Interfaces & interaction',
    description:
      'Responsive web interfaces, product flows, and browser-based creative tools.',
    technologies: [
      'React',
      'Next.js',
      'JavaScript',
      'TypeScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Vite',
      'Framer Motion',
      'Fabric.js',
      'Chart.js',
    ],
    examples: 'Funfy · InceptIQ · FinMate',
  },
  {
    category: 'Backend',
    title: 'APIs & services',
    description:
      'Application APIs, authentication flows, and asynchronous services.',
    technologies: [
      'Node.js',
      'Express',
      'Rust',
      'Axum',
      'PHP',
      'REST APIs',
      'JWT',
      'OAuth 2.0',
      'Redis',
    ],
    examples: 'Rishiraj Auth · Clip · CampusSpace',
  },
  {
    category: 'Data & DevOps',
    title: 'Data & delivery',
    description:
      'Relational and document databases, ORM workflows, version control, and deployment.',
    technologies: [
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Prisma',
      'SQLx',
      'Git',
      'GitHub Actions',
      'Vercel',
      'Render',
    ],
    examples: 'Clip · InceptIQ · ScholarCatalyst · FinMate',
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const visibleGroups =
    activeCategory === 'All'
      ? skillGroups
      : skillGroups.filter((group) => group.category === activeCategory);

  return (
    <SpotlightSection id="skills" label="SKILLS" className="section-shell bg-surface-2">
      <div className="page-width">
        <div className="skills-intro">
          <div>
            <h2 className="section-heading text-foreground">
              Tools behind the work.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              A practical stack, shown in context. Choose a discipline to see
              where each set of tools appears in my projects.
            </p>
          </div>

          <div className="skills-filters" aria-label="Filter technologies">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`skills-filter${activeCategory === category ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="skills-list" aria-live="polite">
          {visibleGroups.map((group) => (
            <article className="skill-group" key={group.category}>
              <div className="skill-group-copy">
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>

              <ul className="skill-technology-list" aria-label={`${group.title} technologies`}>
                {group.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>

              <p className="skill-examples">
                <span>In projects</span>
                {group.examples}
              </p>
            </article>
          ))}
        </div>
      </div>
    </SpotlightSection>
  );
}
