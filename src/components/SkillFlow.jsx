import { useEffect, useMemo, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import {
  BarChart3, Boxes, Brain, Calendar, Code2, Cpu, Database, FileText, Globe, Hexagon, KeyRound, Layers, LayoutDashboard,
  ListChecks, Map, MapPin, MessageCircle, MousePointerClick, Palette, Radio, Route, Server, Smartphone, Store,
} from 'lucide-react';
import { projectFlows, projectSkills } from '../data/projectSkills';
import { groundLine, groundPath, useWidth } from '../lib/trail';

const ICONS = {
  'GPS coordinates': MapPin, H3: Hexagon, Fastify: Server, 'Socket.IO': Radio, 'Next.js': Globe, 'Fabric.js': Palette,
  'Web Workers': Cpu, Axum: Route, Rust: Cpu, SQLx: Database, 'Mobile-first design': Smartphone, Listings: Store,
  'Direct messaging': MessageCircle, Events: Calendar, React: Layers, 'Document handling': FileText, Express: Server,
  'Node.js': Server, 'Google Gemini': Brain, Recharts: BarChart3, 'OAuth 2.0': KeyRound, JWT: KeyRound, Prisma: Boxes,
  Bootstrap: LayoutDashboard, PHP: Server, 'Chart.js': BarChart3, CSS: Palette, 'DOM events': MousePointerClick,
  'Match data': ListChecks, 'Responsive design': Smartphone, Reports: FileText, Maps: Map, 'Status tracking': ListChecks,
  Dashboards: LayoutDashboard, PostgreSQL: Database, IndexedDB: Database, MongoDB: Database, MySQL: Database,
};

const MID = 92;
const AMP = 16;
const LAP_MS = 7000;
const PACKETS = 3;

/** A project's stack as a left-to-right run: packets travel the wire and wake each tile. */
export default function SkillFlow({ project, activeSkill }) {
  const [track, width] = useWidth();
  const still = useReducedMotion();
  const visible = useInView(track, { margin: '80px' });
  const packets = useRef([]);
  const nodes = useRef([]);

  const names = projectFlows[project];
  const all = projectSkills[project];
  const steps = names.map((name) => all.find((skill) => skill.name === name));
  const supporting = all.filter((skill) => !names.includes(skill.name));
  const count = steps.length;
  const wire = useMemo(() => groundPath(width, MID, AMP), [width]);

  useEffect(() => {
    if (still || !visible || !width) return undefined;
    let frame;
    const tick = (now) => {
      const heads = [];
      packets.current.forEach((packet, i) => {
        if (!packet) return;
        const p = (now / LAP_MS + i / PACKETS) % 1;
        const x = p * width;
        heads.push(x);
        packet.setAttribute('transform', `translate(${x.toFixed(1)} ${(MID + groundLine(x, AMP)).toFixed(1)})`);
      });
      nodes.current.slice(0, count).forEach((node, i) => {
        const centre = ((i + 0.5) / count) * width;
        const near = Math.min(...heads.map((x) => Math.abs(x - centre)));
        node?.style.setProperty('--lift', Math.max(0, 1 - near / 62).toFixed(3));
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [still, visible, width, count]);

  useEffect(() => {
    const index = names.indexOf(activeSkill);
    if (index >= 0) nodes.current[index]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: still ? 'auto' : 'smooth' });
  }, [activeSkill, names, still]);

  return (
    <div className="flow">
      <div className="flow-scroll" tabIndex={0} role="region" aria-label={`${project} workflow, left to right`}>
        <div className="flow-track" ref={track} style={{ '--count': count }}>
          <svg className="flow-wire" width={width} height="190" aria-hidden="true">
            <path d={wire} className="flow-wire-base" />
            <path d={wire} className="flow-wire-dash" />
            {!still && Array.from({ length: PACKETS }, (_, i) => (
              <g key={i} ref={(el) => { packets.current[i] = el; }}>
                <circle r="11" className="flow-packet-halo" />
                <circle r="5.5" className="flow-packet" />
              </g>
            ))}
          </svg>
          <ol className="flow-steps">
            {steps.map(({ name, usage }, i) => {
              const Icon = ICONS[name] ?? Code2;
              const x = ((i + 0.5) / count) * width;
              return (
                <li
                  key={name}
                  ref={(el) => { nodes.current[i] = el; }}
                  className={`flow-step tone-${Math.round((i / Math.max(1, count - 1)) * 4)}${activeSkill === name ? ' is-picked' : ''}`}
                  style={{ '--y': `${groundLine(x, AMP).toFixed(1)}px` }}
                >
                  <div className="flow-tile" aria-hidden="true">
                    <svg viewBox="0 0 100 92">
                      <path className="tile-side" d="M4 30V54L50 80L96 54V30Z" />
                      <path className="tile-side tile-side--dark" d="M50 56V80L96 54V30Z" />
                      <path className="tile-top" d="M50 4L96 30L50 56L4 30Z" />
                    </svg>
                    <Icon size={24} strokeWidth={2.2} />
                  </div>
                  <h4>{name}</h4>
                  <p>{usage}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      {supporting.length > 0 && (
        <dl className="flow-support">
          {supporting.map(({ name, usage }) => (
            <div key={name} className={activeSkill === name ? 'is-picked' : undefined}>
              <dt>{name}</dt>
              <dd>{usage}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
