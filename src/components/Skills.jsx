import { Fragment, useState } from 'react';
import { projectSkills, skillsOverview } from '../data/projectSkills';
import SpotlightSection from './SpotlightSection';

const projects = Object.keys(projectSkills);
const directions = ['north', 'west', 'east', 'south'];

export default function Skills() {
  const [activeProject, setActiveProject] = useState(projects[0]);
  const skills = projectSkills[activeProject];
  const [activeSkill, setActiveSkill] = useState(null);
  const selectedSkill = skills.find(({ name }) => name === activeSkill) ?? skills[0];

  return (
    <SpotlightSection id="skills" label="SKILLS" className="section-shell bg-surface-2">
      <div className="page-width">
        <h2 className="section-heading mb-6 text-foreground">Skills</h2>
        <ul className="skills-overview" aria-label="All skills">
          {skillsOverview.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>

        <h3 className="skill-map-heading">How the skills fit together</h3>
        <p className="mb-4 mt-2 text-muted">Pick a project, then select a skill to see how I used it.</p>
        <div className="skill-project-buttons" role="group" aria-label="Choose a project">
          {projects.map((project) => (
            <button
              key={project}
              type="button"
              aria-pressed={activeProject === project}
              onClick={() => {
                if (project === activeProject) return;
                setActiveProject(project);
                setActiveSkill(null);
              }}
            >
              {project}
            </button>
          ))}
        </div>

        <div key={activeProject} className="skill-diagram" role="group" aria-label={`${activeProject} skill map`}>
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
                    <button type="button" aria-pressed={selectedSkill.name === name} aria-controls="skill-usage" onClick={() => setActiveSkill(name)}>
                      {name}
                    </button>
                  </li>
                ))}
              </ul>
            );
          })}
        </div>
        <div id="skill-usage" className="skill-usage" role="status">
          <p className="font-semibold text-foreground">{selectedSkill.name} in {activeProject}</p>
          {selectedSkill.usage && <p className="mt-1 text-muted">{selectedSkill.usage}</p>}
        </div>
      </div>
    </SpotlightSection>
  );
}
