import { Fragment, useMemo, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Code2, Cpu, Database, Layers, Sparkles, Wrench, X } from 'lucide-react';
import { projectSkills, skillsOverview } from '../data/projectSkills';
import SpotlightSection from './SpotlightSection';

const projects = Object.keys(projectSkills);
const directions = ['north', 'west', 'east', 'south'];

const SKILL_GROUPS = [
  {
    id: 'Frontend',
    label: 'Frontend & UI',
    icon: Layers,
    items: [
      'React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS',
      'Tailwind CSS', 'Vite', 'Framer Motion', 'Fabric.js', 'Web Workers',
      'Bootstrap', 'Chart.js', 'Recharts', 'Responsive design', 'DOM events',
    ],
  },
  {
    id: 'Backend',
    label: 'Backend & Systems',
    icon: Cpu,
    items: [
      'Node.js', 'Express', 'Fastify', 'Socket.IO', 'Rust', 'Axum',
      'PHP', 'Python', 'REST APIs', 'JWT', 'OAuth 2.0', 'Redis',
    ],
  },
  {
    id: 'Data',
    label: 'Data & Geo',
    icon: Database,
    items: [
      'PostgreSQL', 'IndexedDB', 'MongoDB', 'MySQL', 'Prisma', 'SQLx',
      'H3', 'GPS coordinates', 'Data modeling',
    ],
  },
  {
    id: 'Tooling',
    label: 'AI & Tooling',
    icon: Wrench,
    items: ['Google Gemini', 'Git', 'GitHub Actions', 'Vercel', 'Render'],
  },
];

const CATEGORY_TABS = ['All', ...SKILL_GROUPS.map((g) => g.id)];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [popupSkill, setPopupSkill] = useState(null);
  const [activeProject, setActiveProject] = useState(projects[0]);
  const skills = projectSkills[activeProject];
  const [activeSkill, setActiveSkill] = useState(null);
  const selectedSkill = skills.find(({ name }) => name === activeSkill) ?? skills[0];

  // Build reverse lookup: skill name -> [{ project, usage }]
  const skillUsageMap = useMemo(() => {
    const map = {};
    Object.entries(projectSkills).forEach(([projectName, entries]) => {
      entries.forEach(({ name, usage }) => {
        if (!map[name]) map[name] = [];
        map[name].push({ project: projectName, usage });
      });
    });
    return map;
  }, []);

  const visibleSkills = useMemo(() => {
    if (activeCategory === 'All') return skillsOverview;
    const group = SKILL_GROUPS.find((g) => g.id === activeCategory);
    return group ? group.items : skillsOverview;
  }, [activeCategory]);

  const getSkillCategory = (skillName) => {
    const group = SKILL_GROUPS.find((g) => g.items.includes(skillName));
    return group?.label ?? 'Core Skill';
  };

  const handleSelectPopupSkill = (skill) => {
    setPopupSkill((prev) => (prev === skill ? null : skill));
  };

  return (
    <SpotlightSection id="skills" label="SKILLS" className="section-shell bg-surface-2">
      <div className="page-width">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="section-heading text-foreground">Skills</h2>
            <p className="mt-2 text-xs sm:text-sm text-muted">
              Click any skill to pop open where and how I used it in real projects.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter skills by category">
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActiveCategory(tab);
                    setPopupSkill(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'border border-border bg-surface text-muted hover:border-primary/50 hover:text-foreground'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Pop-Up Skill Chips */}
        <Motion.ul
          layout
          className="mb-6 flex flex-wrap gap-2 sm:gap-2.5"
          aria-label="All skills"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, index) => {
              const isSelected = popupSkill === skill;
              const usedCount = skillUsageMap[skill]?.length ?? 0;

              return (
                <Motion.li
                  key={skill}
                  layout
                  initial={{ opacity: 0, scale: 0.85, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 26,
                    delay: Math.min(index * 0.015, 0.25),
                  }}
                >
                  <Motion.button
                    type="button"
                    whileHover={{ y: -4, scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                    onClick={() => handleSelectPopupSkill(skill)}
                    aria-expanded={isSelected}
                    className={`group inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs sm:px-3 sm:py-2 sm:text-sm font-medium transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary text-primary-foreground shadow-[0_8px_24px_-6px_rgba(251,113,133,0.45)]'
                        : 'border-border bg-surface text-foreground hover:border-primary/70 hover:bg-surface-3 hover:shadow-[0_10px_24px_-8px_rgba(251,113,133,0.35)]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-transform group-hover:scale-125 ${
                        isSelected ? 'bg-primary-foreground' : 'bg-primary'
                      }`}
                    />
                    <span>{skill}</span>
                    {usedCount > 0 && (
                      <span
                        className={`ml-0.5 rounded px-1 text-[10px] font-semibold ${
                          isSelected
                            ? 'bg-black/15 text-primary-foreground'
                            : 'bg-surface-2 text-muted-2 group-hover:text-primary'
                        }`}
                      >
                        {usedCount}
                      </span>
                    )}
                  </Motion.button>
                </Motion.li>
              );
            })}
          </AnimatePresence>
        </Motion.ul>

        {/* Animated Pop-Up Detail Card when a skill chip is clicked */}
        <AnimatePresence>
          {popupSkill && (
            <Motion.div
              key={popupSkill}
              initial={{ opacity: 0, scale: 0.94, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -6 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              className="mb-10 rounded-2xl border border-primary/40 bg-surface p-4 sm:p-6 shadow-[0_20px_50px_-15px_rgba(251,113,133,0.22)]"
              role="region"
              aria-label={`${popupSkill} details`}
            >
              <div className="flex items-start justify-between gap-4 border-b border-border/70 pb-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Code2 size={16} />
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-foreground">{popupSkill}</h3>
                    <p className="text-xs text-muted-2">{getSkillCategory(popupSkill)}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setPopupSkill(null)}
                  className="rounded-lg p-1.5 text-muted hover:bg-surface-2 hover:text-foreground transition-colors"
                  aria-label="Close skill popup"
                >
                  <X size={16} />
                </button>
              </div>

              {skillUsageMap[popupSkill]?.length > 0 ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {skillUsageMap[popupSkill].map(({ project, usage }) => (
                    <button
                      key={project}
                      type="button"
                      onClick={() => {
                        setActiveProject(project);
                        setActiveSkill(popupSkill);
                      }}
                      className="group rounded-xl border border-border bg-surface-2/70 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-primary/60"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary">
                          {project}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-primary">
                          <Sparkles size={11} />
                          View in map
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{usage}</p>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-xs sm:text-sm text-muted">
                  Part of my core engineering toolkit across frontend, backend, and deployment workflows.
                </p>
              )}
            </Motion.div>
          )}
        </AnimatePresence>

        {/* Project Skill Map */}
        <h3 className="skill-map-heading">How the skills fit together</h3>
        <p className="mb-4 mt-2 text-xs sm:text-sm text-muted">Pick a project, then select a skill to see how I used it.</p>
        <div className="skill-project-buttons" role="group" aria-label="Choose a project">
          {projects.map((project) => (
            <Motion.button
              key={project}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              aria-pressed={activeProject === project}
              onClick={() => {
                if (project === activeProject) return;
                setActiveProject(project);
                setActiveSkill(null);
              }}
            >
              {project}
            </Motion.button>
          ))}
        </div>

        <Motion.div
          key={activeProject}
          initial={{ opacity: 0, scale: 0.97, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          className="skill-diagram"
          role="group"
          aria-label={`${activeProject} skill map`}
        >
          <div className="skill-diagram-center">
            <span>
              {activeProject.split(/(?<=[a-z])(?=[A-Z][a-z])/).map((word, index) => (
                <Fragment key={word}>{index > 0 && <wbr />}{word}</Fragment>
              ))}
            </span>
          </div>
          {directions.map((direction) => {
            const branch = skills.filter((skill) => skill.direction === direction);
            return (
              <ul key={direction} className={`skill-branch skill-branch--${direction}`} style={{ '--node-count': branch.length }}>
                {branch.map(({ name }) => (
                  <li key={name} className="skill-node">
                    <Motion.button
                      type="button"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      aria-pressed={selectedSkill.name === name}
                      aria-controls="skill-usage"
                      onClick={() => setActiveSkill(name)}
                    >
                      {name}
                    </Motion.button>
                  </li>
                ))}
              </ul>
            );
          })}
        </Motion.div>

        <AnimatePresence mode="wait">
          <Motion.div
            key={`${activeProject}-${selectedSkill.name}`}
            id="skill-usage"
            className="skill-usage rounded-xl border border-border"
            role="status"
            initial={{ opacity: 0, y: 6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <p className="font-semibold text-foreground">{selectedSkill.name} in {activeProject}</p>
            {selectedSkill.usage && <p className="mt-1 text-sm text-muted">{selectedSkill.usage}</p>}
          </Motion.div>
        </AnimatePresence>
      </div>
    </SpotlightSection>
  );
}
