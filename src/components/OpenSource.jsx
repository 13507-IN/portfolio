import { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import SpotlightSection from './SpotlightSection';

const categories = ['All', 'Merged PRs', 'Community', 'Libraries & Tools'];

const contributions = [
  {
    id: 'kana-dojo',
    title: 'lingdojo / kana-dojo',
    type: 'Merged PR',
    category: 'Merged PRs',
    description:
      'Submitted merged pull request #31809 enhancing user interface rendering and state persistence on the interactive Japanese kana learning platform.',
    prNumber: '#31809',
    role: 'Contributor',
    tags: ['TypeScript', 'React', 'CSS'],
    github: 'https://github.com/lingdojo/kana-dojo/pull/31809',
    repoUrl: 'https://github.com/lingdojo/kana-dojo',
    highlight: 'Merged into main',
  },
  {
    id: 'rishiraj-auth',
    title: '13507-IN / Rishiraj-Auth',
    type: 'Library & Tool',
    category: 'Libraries & Tools',
    description:
      'A production-grade, zero-vendor-lockin authentication engine featuring multi-tier RBAC, dual-token access/refresh rotation, and native Google OAuth middleware.',
    role: 'Creator & Maintainer',
    tags: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Redis', 'JWT'],
    github: 'https://github.com/13507-IN/Rishiraj-Auth',
    repoUrl: 'https://github.com/13507-IN/Rishiraj-Auth',
    highlight: 'Modular Identity Engine',
  },
  {
    id: 'clip',
    title: '13507-IN / Clip',
    type: 'Library & Tool',
    category: 'Libraries & Tools',
    description:
      'High-performance systems microservice in Rust with Axum and SQLx. Achieves sub-2ms redirect resolution and analytics tracking with in-memory caching.',
    role: 'Creator & Maintainer',
    tags: ['Rust', 'Axum', 'SQLx', 'PostgreSQL', 'Systems'],
    github: 'https://github.com/13507-IN/Clip',
    repoUrl: 'https://github.com/13507-IN/Clip',
    highlight: 'Sub-2ms Latency',
  },
  {
    id: 'fitaura',
    title: '13507-IN / FitAura',
    type: 'Library & Tool',
    category: 'Libraries & Tools',
    description:
      'Open-source AI-assisted styling and grooming recommendation engine with Next.js and Google Gemini API structured JSON inference.',
    role: 'Creator & Maintainer',
    tags: ['Next.js', 'TypeScript', 'Gemini API', 'Tailwind CSS'],
    github: 'https://github.com/13507-IN/FitAura',
    repoUrl: 'https://github.com/13507-IN/FitAura',
    highlight: 'AI Full-Stack App',
  },
  {
    id: 'gowavy',
    title: '13507-IN / GoWavy',
    type: 'Library & Tool',
    category: 'Libraries & Tools',
    description:
      'Lightweight SVG wave shape and dynamic fluid gradient generator built for modern web interfaces and frontend developers.',
    role: 'Creator & Maintainer',
    tags: ['TypeScript', 'SVG', 'Canvas'],
    github: 'https://github.com/13507-IN/GoWavy',
    repoUrl: 'https://github.com/13507-IN/GoWavy',
    highlight: 'Developer Tooling',
  },
  {
    id: 'yew',
    title: 'yewstack / yew',
    type: 'Community contribution',
    category: 'Community',
    description:
      'Participated in community discussions and issue tracking for Yew, the modern Rust framework for compiling multi-threaded web applications using WebAssembly.',
    role: 'Contributor & Triage',
    tags: ['Rust', 'WebAssembly', 'Wasm'],
    github: 'https://github.com/yewstack/yew',
    repoUrl: 'https://github.com/yewstack/yew',
    highlight: 'Wasm Ecosystem',
  },
];

export default function OpenSource() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredContributions =
    activeCategory === 'All'
      ? contributions
      : contributions.filter((c) => c.category === activeCategory);

  return (
    <SpotlightSection id="opensource" label="OPEN SOURCE" className="section-shell overflow-hidden bg-surface-2/50">
      <div className="page-width mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="section-heading text-foreground">
            Open-source work.
          </h2>
          <p className="section-copy mt-3">
            My work includes a merged contribution, community triage, and tools I build and maintain.
          </p>
        </div>

        {/* Category Filters */}
        <div className="open-source-filters" role="group" aria-label="Filter open-source work">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`open-source-filter${activeCategory === cat ? ' is-active' : ''}`}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="page-width">
        <Motion.div layout className="open-source-list" aria-live="polite">
          <AnimatePresence initial={false}>
            {filteredContributions.map((item, index) => (
              <Motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, delay: index * 0.025 }}
                className="open-source-entry"
              >
                <div className="open-source-meta">
                  <p>{item.type}{item.prNumber ? ` · ${item.prNumber}` : ''}</p>
                  <p>{item.role}</p>
                </div>

                <div className="open-source-copy">
                  <a href={item.github} target="_blank" rel="noopener noreferrer">
                    {item.title}
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                  <p>{item.description}</p>
                  <ul aria-label={`${item.title} technologies`}>
                    {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>

                <a
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="open-source-link"
                >
                  View repository <ExternalLink size={14} aria-hidden="true" />
                </a>
              </Motion.article>
            ))}
          </AnimatePresence>
        </Motion.div>

        {/* GitHub Callout Footer */}
        <div className="open-source-callout">
          <div className="flex items-center gap-3.5">
            <div className="open-source-callout-icon">
              <Github size={22} />
            </div>
            <div>
              <p className="text-base font-bold text-foreground">
                More open-source repositories and experimental code
              </p>
              <p className="mt-1 text-sm text-muted">
                Explore full commit history, branches, and community PRs on GitHub.
              </p>
            </div>
          </div>

          <a
            href="https://github.com/13507-IN"
            target="_blank"
            rel="noopener noreferrer"
            className="open-source-profile-link"
          >
            <Github size={17} aria-hidden="true" /> Visit GitHub profile
          </a>
        </div>
      </div>
    </SpotlightSection>
  );
}
