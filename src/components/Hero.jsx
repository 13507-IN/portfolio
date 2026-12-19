import { ArrowDownRight, ArrowUpRight, ChartNoAxesCombined, FileText, MapPin, Sticker, Store } from 'lucide-react';
import myimage from '../assets/myimage.jpeg';
import { FEATURED_IDS, projects } from './Projects';
import SpotlightSection from './SpotlightSection';

const projectIcons = { campuskart: Store, funfy: Sticker, inceptiq: ChartNoAxesCombined };
const featuredDemos = FEATURED_IDS.map((id) => projects.find((project) => project.id === id))
  .filter((project) => project?.demo);

export default function Hero() {
  return (
    <SpotlightSection id="hero" label="RISHIRAJ" className="hero-shell">
      <div className="hero-grid page-width relative z-10 grid items-start gap-7 lg:gap-16">
        <div className="hero-copy">
          <h1 className="hero-title text-foreground">
            I build useful web products.
          </h1>

          <p className="hero-summary mt-4 text-muted">
            Engineering student in Kolkata and founder of CampusSpace. I build
            responsive interfaces and practical APIs, from the first user flow
            to the backend that supports it.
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
