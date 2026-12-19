import { ArrowDownRight, ArrowUpRight, FileText, Footprints, GraduationCap, MapPin, Sticker, Store } from 'lucide-react';
import myimage from '../assets/myimage.jpeg';
import { writing } from '../data/writing';
import { FEATURED_IDS, projects } from './Projects';
import SpotlightSection from './SpotlightSection';

const projectIcons = { campuskart: Store, stepclaim: Footprints, funfy: Sticker, scholarcatalyst: GraduationCap };
const featuredDemos = FEATURED_IDS.map((id) => projects.find((project) => project.id === id))
  .filter((project) => project?.demo);
const featuredArticle = writing[0];

export default function Hero() {
  return (
    <SpotlightSection label="RISHIRAJ" className="hero-shell" background>
      <div className="hero-grid page-width relative z-10 grid items-start gap-7 lg:gap-16">
        <div className="hero-copy">
          <h1 className="hero-title text-foreground">
            I build useful web products.
          </h1>

          <p className="hero-summary mt-4 text-muted">
            Engineering student in Kolkata and founder of CampusSpace. I build
            responsive web apps and the APIs behind them.
          </p>

          <p className="hero-details mt-3">
            <span className="hero-detail-item">
              <MapPin size={16} aria-hidden="true" />
              Kolkata, India
            </span>
            <span className="hero-detail-item">B.Tech · 2024–2028</span>
            <span className="hero-detail-item">Open to opportunities</span>
          </p>

          <div className="hero-actions mt-5 grid max-w-xl grid-cols-2 gap-3">
            <a href="#projects" className="hero-action hero-action--primary">
              Explore projects
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a href="/resume.html" className="hero-action hero-action--secondary">
              <FileText size={16} aria-hidden="true" />
              View résumé
            </a>
          </div>

          <nav className="hero-projects mt-4" aria-labelledby="hero-projects-label">
            <p id="hero-projects-label" className="text-sm font-medium text-muted">
              Featured projects
            </p>
            <ul className="hero-project-links">
              {featuredDemos.map(({ id, title, demo }) => {
                const Icon = projectIcons[id] ?? ArrowUpRight;
                return (
                  <li key={id}>
                    <a href={demo} target="_blank" rel="noopener noreferrer">
                      <Icon size={16} aria-hidden="true" />
                      {title}
                      <span className="sr-only"> (live demo, opens in a new tab)</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hero-highlights">
            <div>
              <a href="#writing" className="hero-highlight-label">Writing</a>
              <a href={featuredArticle.url} target="_blank" rel="noopener noreferrer">
                {featuredArticle.shortTitle} <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
            <div>
              <a href="#opensource" className="hero-highlight-label">Open source</a>
              <a href="https://github.com/DSuper03/zynvo/pull/233" target="_blank" rel="noopener noreferrer">
                Zynvo · Merged PR <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <figure className="hero-visual relative w-full">
          <img
            src={myimage}
            alt="Portrait of Rishiraj Debnath"
            className="h-full w-full object-cover object-center"
            fetchPriority="high"
          />
          <figcaption className="hero-caption">
            <span>Rishiraj Debnath</span>
            <span>Student · Founder · Developer</span>
          </figcaption>
        </figure>
      </div>
    </SpotlightSection>
  );
}
