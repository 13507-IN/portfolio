import { useEffect, useMemo, useRef, useState } from 'react';
import { motion as Motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { BookOpen, ExternalLink, Github } from 'lucide-react';
import { groundLine, groundPath, useWidth } from '../lib/trail';

const GROUND_H = 170;
const PATH_MID = 62;
const PATH_AMP = 13;

const pathY = (x) => PATH_MID + groundLine(x, PATH_AMP);

/** Wide rolling silhouette for one parallax layer. */
function hillPath(seed, base, amp) {
  let d = 'M0 300';
  for (let x = 0; x <= 2000; x += 40) {
    const y = base - Math.sin(x / 210 + seed) * amp - Math.sin(x / 93 + seed * 2.3) * amp * 0.42;
    d += `L${x} ${y.toFixed(1)}`;
  }
  return `${d}L2000 300Z`;
}

const HILLS = [
  { className: 'hill hill--far', d: hillPath(1.2, 120, 58), shift: '-12%' },
  { className: 'hill hill--mid', d: hillPath(3.4, 180, 40), shift: '-24%' },
  { className: 'hill hill--near', d: hillPath(5.1, 232, 24), shift: '-38%' },
];

/** StepClaim has no screenshot yet, so draw its idea: a route claiming hex cells. */
export function HexBoard({ decorative = false }) {
  const cells = useMemo(() => {
    const out = [];
    for (let r = 0; r < 8; r += 1) {
      for (let q = 0; q < 12; q += 1) {
        const x = 18 + q * 31.2 + (r % 2 ? 15.6 : 0);
        const y = 14 + r * 27;
        const route = 112 + Math.sin(x / 58) * 44;
        const rival = Math.hypot(x - 318, y - 42) < 46;
        const gap = Math.abs(y - route);
        out.push({ x, y, kind: rival ? 'rival' : gap < 34 && x < 300 ? 'mine' : 'free', delay: x / 150 });
      }
    }
    return out;
  }, []);
  let route = '';
  for (let x = 0; x <= 296; x += 8) route += `${x ? 'L' : 'M'}${x} ${(112 + Math.sin(x / 58) * 44).toFixed(1)}`;

  return (
    <svg className="hexboard" viewBox="0 0 372 209" preserveAspectRatio="xMidYMid slice" {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': 'Illustration of a walking route claiming hex cells on a map' })}>
      <rect width="372" height="209" className="hexboard-bg" />
      {cells.map(({ x, y, kind, delay }) => (
        <path
          key={`${x}-${y}`}
          className={`cell cell--${kind}`}
          style={{ '--delay': `${delay}s` }}
          d={`M${x} ${y - 17}l14.6 8.5v17l-14.6 8.5l-14.6 -8.5v-17Z`}
        />
      ))}
      <path d={route} className="hexboard-route" />
      <circle cx="296" cy={112 + Math.sin(296 / 58) * 44} r="7" className="hexboard-you" />
    </svg>
  );
}

function Pine({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className="pine">
      <rect x="-3" y="-12" width="6" height="14" className="pine-trunk" />
      <path d="M0 -62L17 -30H-17Z" className="pine-top" />
      <path d="M0 -44L22 -8H-22Z" />
    </g>
  );
}

function Hiker({ progress }) {
  const left = useTransform(progress, (p) => Math.sin(p * 130) * 26);
  const right = useTransform(progress, (p) => Math.sin(p * 130) * -26);
  return (
    <svg className="hiker" viewBox="0 0 40 64" aria-hidden="true">
      <Motion.rect x="17" y="40" width="7" height="22" rx="2" fill="#3d5a80" style={{ rotate: left, originX: '50%', originY: '0%' }} />
      <Motion.rect x="17" y="40" width="7" height="22" rx="2" fill="#5377a3" style={{ rotate: right, originX: '50%', originY: '0%' }} />
      <rect x="6" y="22" width="10" height="17" rx="3" fill="#f27f57" />
      <rect x="13" y="20" width="15" height="23" rx="4" fill="#232b38" />
      <rect x="13" y="3" width="16" height="16" rx="4" fill="#c98f68" />
      <path d="M11 12V5a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v2H17v5Z" fill="#1c1a20" />
      <path d="M22 10h8" stroke="#1c1a20" strokeWidth="2" />
    </svg>
  );
}

function Station({ project, index, count, progress, flat, onInspect }) {
  // GitHub sync fills missing images with generic repo cards; the drawing says more.
  const shot = project.image && !/opengraph|githubassets/.test(project.image) ? project.image : null;
  const step = count > 1 ? 1 / (count - 1) : 1;
  const at = index * step;
  const range = [at - step, at, at + step];
  const rotateY = useTransform(progress, range, [-38, 0, 38]);
  const z = useTransform(progress, range, [-180, 0, -180]);

  return (
    <Motion.article
      id={`station-${project.id}`}
      className="station"
      style={flat ? undefined : { rotateY, z, transformPerspective: 1300 }}
      aria-label={project.title}
    >
      <div className="station-board">
        <div className="station-media">
          {shot ? <img src={shot} alt={project.alt || `${project.title} preview`} /> : <HexBoard />}
        </div>
        <div className="station-copy">
          <h3>{project.title}</h3>
          {project.status && <p className="station-status">{project.status}</p>}
          <p className="station-text">{project.description}</p>
          <ul className="station-points">
            {project.highlights?.slice(0, 2).map((point) => <li key={point}>{point}</li>)}
          </ul>
          <ul className="station-tags" aria-label={`${project.title} technologies`}>
            {project.tags.slice(0, 4).map((tag) => <li key={tag} className="project-tag">{tag}</li>)}
          </ul>
          <div className="station-actions">
            <button type="button" onClick={() => onInspect(project)} className="key key--primary key--small">
              <BookOpen size={16} aria-hidden="true" /> Read notes
            </button>
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="key key--small">
                Live site <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-card-icon-link" aria-label={`${project.title} source on GitHub`}>
                <Github size={19} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
      <span className="station-legs" aria-hidden="true" />
    </Motion.article>
  );
}

export default function FeaturedTrail({ projects, onInspect }) {
  const flat = Boolean(useReducedMotion());
  const outer = useRef(null);
  const [trackRef, trackW] = useWidth();
  const [viewW, setViewW] = useState(() => document.documentElement.clientWidth);
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] });
  const count = projects.length;

  useEffect(() => {
    const update = () => setViewW(document.documentElement.clientWidth);
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const travel = Math.max(0, trackW - viewW);
  const spotAt = (p) => viewW * (0.28 + 0.44 * p) + p * travel;
  const x = useTransform(scrollYProgress, (p) => -p * travel);
  const hikerX = useTransform(scrollYProgress, spotAt);
  const hikerY = useTransform(hikerX, (value) => pathY(value));
  const dusk = useTransform(scrollYProgress, [0.15, 1], [0, 1]);
  const shifts = [
    useTransform(scrollYProgress, [0, 1], ['0%', HILLS[0].shift]),
    useTransform(scrollYProgress, [0, 1], ['0%', HILLS[1].shift]),
    useTransform(scrollYProgress, [0, 1], ['0%', HILLS[2].shift]),
  ];

  const path = useMemo(() => groundPath(trackW, PATH_MID, PATH_AMP), [trackW]);
  const pines = useMemo(() => {
    const out = [];
    for (let i = 0; i * 148 < trackW; i += 1) {
      const px = i * 148 + ((i * 67) % 90);
      out.push({ x: px, y: pathY(px) - 20 + ((i * 31) % 10), s: 0.75 + ((i * 37) % 50) / 80 });
    }
    return out;
  }, [trackW]);

  const intro = (
    <div className="trail-intro page-width">
      <h2 className="section-heading">Selected work</h2>
      <p>From campus tools and a browser design studio to StepClaim, the multiplayer game I’m building now.</p>
    </div>
  );

  if (flat) {
    return (
      <div id="trail" className="trail trail--flat" ref={outer}>
        {intro}
        <div className="trail-stack page-width" ref={trackRef}>
          {projects.map((project, index) => (
            <Station key={project.id} project={project} index={index} count={count} progress={scrollYProgress} flat onInspect={onInspect} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div id="trail" data-pinned="true" className="trail" ref={outer} style={{ height: `${count * 95}vh` }}>
      <div className="trail-view">
        <Motion.div className="trail-dusk" style={{ opacity: dusk }} aria-hidden="true" />
        <div aria-hidden="true">
          {HILLS.map((hill, i) => (
            <Motion.svg key={hill.className} className={hill.className} style={{ x: shifts[i] }} viewBox="0 0 2000 300" preserveAspectRatio="none">
              <path d={hill.d} />
            </Motion.svg>
          ))}
        </div>
        {intro}
        <Motion.div className="trail-track" ref={trackRef} style={{ x }}>
          {projects.map((project, index) => (
            <Station key={project.id} project={project} index={index} count={count} progress={scrollYProgress} onInspect={onInspect} />
          ))}
          <svg className="trail-ground" width={trackW} height={GROUND_H} aria-hidden="true">
            {pines.map((pine) => <Pine key={pine.x} {...pine} />)}
            <path d={`${groundPath(trackW, PATH_MID - 22, PATH_AMP)}V${GROUND_H}H0Z`} className="ground-fill" />
            <path d={path} className="ground-path" />
            <clipPath id="walked"><Motion.rect x="0" y="0" height={GROUND_H} width={hikerX} /></clipPath>
            <path d={path} className="ground-path ground-path--walked" clipPath="url(#walked)" />
            {projects.map((project, i) => {
              const px = spotAt(count > 1 ? i / (count - 1) : 0);
              return <path key={project.id} className={`waypoint waypoint--${i}`} d={`M${px} ${pathY(px) - 9}l17 7v5l-17 7l-17 -7v-5Z`} />;
            })}
          </svg>
          <Motion.div className="hiker-spot" style={{ x: hikerX, y: hikerY }}>
            <Hiker progress={scrollYProgress} />
          </Motion.div>
        </Motion.div>
      </div>
    </div>
  );
}
