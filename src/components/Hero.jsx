import { ArrowDownRight, FileText, MapPin } from 'lucide-react';
import myimage from '../assets/myimage.jpeg';
import SpotlightSection from './SpotlightSection';

export default function Hero() {
  return (
    <SpotlightSection id="hero" label="RISHIRAJ" className="hero-shell flex items-center">
      <div className="hero-grid page-width relative z-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="hero-copy">
          <h1 className="hero-title text-foreground">
            I build useful web products.
          </h1>

          <p className="hero-summary mt-5 text-muted">
            ECE student in Kolkata and founder of CampusSpace. I build
            responsive interfaces and practical APIs, from the first user flow
            to the backend that supports it.
          </p>

          <p className="hero-details mt-5">
            <span className="hero-detail-item">
              <MapPin size={16} aria-hidden="true" />
              Kolkata, India
            </span>
            <span className="hero-detail-item">B.Tech ECE · 2024–2028</span>
            <span className="hero-detail-item">Open to opportunities</span>
          </p>

          <div className="hero-actions mt-7 grid grid-cols-2 gap-3">
            <a href="#projects" className="hero-action hero-action--primary">
              Explore projects
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a href="/resume.html" className="hero-action hero-action--secondary">
              <FileText size={16} aria-hidden="true" />
              View résumé
            </a>
          </div>
        </div>

        <figure className="hero-visual relative mx-auto w-full">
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
