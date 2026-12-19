import { motion as Motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SpotlightSection from './SpotlightSection';

const highlights = [
  {
    title: 'Education',
    line1: 'B.Tech in ECE (2024 - 2028)',
    line2: 'Techno India Salt Lake, Kolkata',
    line3: 'Engineering foundation with hands-on software projects',
  },
  {
    title: 'Web development',
    line1: 'Frontend interfaces & backend APIs',
    line2: 'React, Next.js, Node.js, Express, PHP',
    line3: 'Public code and live products in selected work',
  },
  {
    title: 'Product work',
    line1: 'Founder of CampusSpace',
    line2: 'Student marketplace for campus communities',
    line3: 'Building from an idea through a live experience',
  },
];

export default function About() {
  const [ref, inView] = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  return (
    <SpotlightSection
      id="about"
      label="ABOUT"
      ref={ref}
      className="section-shell bg-background"
    >
      <div className="page-width">
        <Motion.div
          className="mb-12 sm:mb-16 max-w-3xl"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="section-heading text-foreground mb-4">
            I turn ideas into useful products.
          </h2>
          <p className="text-muted text-base sm:text-lg leading-relaxed max-w-2xl">
            I enjoy the full path from a user problem to a working product:
            shaping a clear flow, building its interface, and designing the
            API and data model behind it.
          </p>
        </Motion.div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Main About Copy Card */}
          <Motion.div
            className="about-copy space-y-5"
            initial={{ opacity: 0, y: 34 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-4 text-base leading-8 text-muted sm:text-lg">
              <p>
                I&apos;m an{' '}
                <span className="font-semibold text-primary">
                  Electronics & Communication Engineering
                </span>{' '}
                student and developer focused on building resilient APIs,
                intuitive user interfaces, and systems that solve real problems.
              </p>
              <p className="text-muted-2">
                I founded CampusSpace, a live student marketplace, and built
                projects such as Funfy&apos;s browser design studio and InceptIQ&apos;s
                React and Express analysis workflow. Each one has taught me
                to connect product decisions with implementation details.
              </p>
              <p className="text-muted-2">
                I&apos;m looking for a web development role where I can contribute
                to frontend features, backend APIs, and the details that make
                the whole experience work well.
              </p>
            </div>

            <div className="about-practice">
              <span>Responsive interfaces</span>
              <span>API development</span>
              <span>Product thinking</span>
            </div>
          </Motion.div>

          {/* Highlights & Milestones Cards */}
          <div className="grid gap-5">
            {highlights.map((item, index) => (
                <Motion.div
                  key={item.title}
                  className="about-fact"
                  initial={{ opacity: 0, x: 34 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.2 + index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <h3 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <div className="mt-2 space-y-1 text-sm leading-6 text-muted">
                    <p className="font-medium text-foreground">{item.line1}</p>
                    <p>{item.line2}</p>
                    <p className="text-muted-2">{item.line3}</p>
                    </div>
                </Motion.div>
            ))}
          </div>
        </div>
      </div>
    </SpotlightSection>
  );
}
