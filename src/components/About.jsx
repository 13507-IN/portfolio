import { useRef } from 'react';
import { motion as Motion, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import myimage from '../assets/myimage.jpeg';
import Section from './Section';

const spring = { stiffness: 140, damping: 18 };

function PlayerCard() {
  const card = useRef(null);
  const still = useReducedMotion();
  const px = useSpring(0, spring);
  const py = useSpring(0, spring);
  const rotateY = useTransform(px, [-0.5, 0.5], [-14, 14]);
  const rotateX = useTransform(py, [-0.5, 0.5], [10, -10]);
  const photoX = useTransform(px, [-0.5, 0.5], [9, -9]);

  const tilt = (event) => {
    if (still || event.pointerType === 'touch') return;
    const box = card.current.getBoundingClientRect();
    px.set((event.clientX - box.left) / box.width - 0.5);
    py.set((event.clientY - box.top) / box.height - 0.5);
  };
  const rest = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className="player" ref={card} onPointerMove={tilt} onPointerLeave={rest}>
      <Motion.figure className="player-card" style={{ rotateX, rotateY }}>
        <div className="player-photo">
          <Motion.img src={myimage} alt="Portrait of Rishiraj Debnath" style={{ x: photoX, scale: 1.08 }} />
        </div>
        <figcaption>
          <p className="player-name">Rishiraj Debnath</p>
          <p>Student, founder, developer</p>
        </figcaption>
      </Motion.figure>
    </div>
  );
}

export default function About() {
  return (
    <Section id="about" className="section-shell bg-background">
      <div className="page-width about-grid">
        <PlayerCard />
        <div className="about-copy">
          <h2 className="section-heading">Full-stack developer and engineering student.</h2>
          <div className="about-text">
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
          <dl className="about-facts">
            <div>
              <dt>Currently building StepClaim</dt>
              <dd>A multiplayer game that turns GPS activity into territory captures on a live map.</dd>
            </div>
            <div>
              <dt>B.Tech, 2024–2028</dt>
              <dd>Techno India Salt Lake, Kolkata</dd>
            </div>
          </dl>
          <a href="#contact" className="key">
            Get in touch
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </Section>
  );
}
