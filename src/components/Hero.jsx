import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, FileText, MapPin } from 'lucide-react';
import { FEATURED_IDS, projects } from './Projects';
import { goToStation } from '../lib/trail';

const World = lazy(() => import('../world/World'));
const featured = FEATURED_IDS.map((id) => projects.find((project) => project.id === id)).filter(Boolean);

function canUseWebGL() {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'));
  } catch {
    return false;
  }
}

// If the 3D scene fails, the sky and all hero content still work.
class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFail();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Hero({ theme }) {
  const still = useReducedMotion();
  const labels = useRef({});
  const [has3d, setHas3d] = useState(canUseWebGL);
  const [active, setActive] = useState(true);

  // The hero is sticky and gets covered, so pause rendering by scroll position.
  useEffect(() => {
    const update = () => setActive(window.scrollY < window.innerHeight && !document.hidden);
    update();
    window.addEventListener('scroll', update, { passive: true });
    document.addEventListener('visibilitychange', update);
    return () => {
      window.removeEventListener('scroll', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return (
    <section className={`hero-shell${has3d ? ' has-world' : ''}`}>
      <div className="hero-world">
        {has3d && (
          <SceneBoundary onFail={() => setHas3d(false)}>
            <Suspense fallback={null}>
              <World night={theme === 'dark'} still={Boolean(still)} active={active} labels={labels} onSelect={goToStation} />
            </Suspense>
          </SceneBoundary>
        )}
      </div>

      <div className="hero-copy page-width">
        <h1 className="hero-title">I build useful web products.</h1>
        <p className="hero-summary">
          Engineering student in Kolkata and founder of CampusSpace. I build
          responsive web apps and the APIs behind them.
        </p>
        <p className="hero-details">
          <span><MapPin size={15} aria-hidden="true" /> Kolkata, India</span>
          <span>B.Tech 2024–2028</span>
          <span>Open to opportunities</span>
        </p>
        <div className="hero-actions">
          <a href="#projects" className="key key--primary">
            Explore projects
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="/resume.html" className="key">
            <FileText size={17} aria-hidden="true" />
            View résumé
          </a>
        </div>
      </div>

      <nav className="hero-signs" aria-label="Featured projects">
        {featured.map(({ id, title }) => (
          <a
            key={id}
            ref={(el) => { labels.current[id] = el; }}
            href="#projects"
            className={`hero-sign hero-sign--${id}`}
            onClick={(event) => {
              event.preventDefault();
              goToStation(id);
            }}
          >
            {title}
          </a>
        ))}
      </nav>
    </section>
  );
}
