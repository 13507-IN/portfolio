import { ArrowDownRight } from 'lucide-react';
import SpotlightSection from './SpotlightSection';

export default function About() {
  return (
    <SpotlightSection id="about" label="ABOUT" className="section-shell bg-background">
      <div className="page-width grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
        <div className="about-copy">
          <h2 className="section-heading max-w-[20ch] text-foreground">
            Full-stack developer and engineering student.
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              I founded CampusSpace after seeing textbook listings get buried in college
              group chats. It gives students a place to find used gear and message sellers
              directly.
            </p>
            <p>
              I work across the interface, API, and data model. In Funfy&apos;s browser design
              studio, I moved background removal into a Web Worker so people can keep editing
              while their image is processed.
            </p>
          </div>

          <a href="#contact" className="about-contact mt-6 inline-flex items-center gap-2">
            Get in touch
            <ArrowDownRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="about-facts">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Currently building StepClaim</h3>
            <p className="mt-2 leading-relaxed text-muted">
              A multiplayer game that turns GPS activity into territory captures on a live map.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground">Education</h3>
            <p className="mt-2 font-medium text-foreground">B.Tech · 2024–2028</p>
            <p className="mt-1 text-muted">Techno India Salt Lake, Kolkata</p>
          </div>
        </div>
      </div>
    </SpotlightSection>
  );
}
