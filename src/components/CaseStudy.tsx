import { Link } from 'react-router-dom';
import type { Project } from '../types';
import { projects } from '../data/projects';
import { siteConfig } from '../data/config';
import ProjectMockup from './ProjectMockup';

interface CaseStudyProps {
  project: Project;
}

function CaseStudy({ project }: CaseStudyProps) {
  const projectIndex = projects.findIndex((entry) => entry.slug === project.slug);
  const previousProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const availableTechnologies = project.technologies.filter(
    (technology) => technology !== 'TODO_REPLACE',
  );
  const availableResponsibilities = project.responsibilities.filter(
    (responsibility) => responsibility !== 'TODO_REPLACE',
  );
  const availableSections = project.sections.filter(
    (section) =>
      section.title !== 'TODO_REPLACE' &&
      section.content !== 'TODO_REPLACE' &&
      !section.title.toLowerCase().includes('responsibilit'),
  );

  return (
    <article className="case-study">
      <header className="case-study__hero">
        <div className="case-study__intro">
          <a className="back-link" href="/#work">
            ← {siteConfig.content.caseStudy.backToProjects}
          </a>
          <p className="case-study__category">{project.category}</p>
          <h1>{project.title}</h1>
          {project.role !== 'TODO_REPLACE' && (
            <p className="case-study__role">{project.role}</p>
          )}
          {project.summary !== 'TODO_REPLACE' && (
            <p className="case-study__summary">{project.summary}</p>
          )}
        </div>
        <ProjectMockup variant={projectIndex + 1} />
      </header>

      {(availableTechnologies.length > 0 ||
        availableSections.length > 0 ||
        availableResponsibilities.length > 0) && (
        <div
          className={`case-study__details${
            availableTechnologies.length === 0
              ? ' case-study__details--no-sidebar'
              : ''
          }`}
        >
          {availableTechnologies.length > 0 && (
            <aside className="case-study__sidebar">
              <h2>{siteConfig.content.caseStudy.technologies}</h2>
              <ul className="case-study__technology-list">
                {availableTechnologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </aside>
          )}

          <div className="case-study__content">
            {availableSections.map((section) => (
              <section className="case-study__section" key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.content}</p>
              </section>
            ))}
            {availableResponsibilities.length > 0 && (
              <section className="case-study__section">
                <h2>{siteConfig.content.caseStudy.contributions}</h2>
                <ul>
                  {availableResponsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      )}

      <nav aria-label="Project navigation" className="case-study__pagination">
        <Link
          onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}
          to={`/projects/${previousProject.slug}`}
        >
          <span>{siteConfig.content.caseStudy.previousProject}</span>
          <strong>{previousProject.title}</strong>
        </Link>
        <Link
          onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}
          to={`/projects/${nextProject.slug}`}
        >
          <span>{siteConfig.content.caseStudy.nextProject}</span>
          <strong>{nextProject.title}</strong>
        </Link>
      </nav>
    </article>
  );
}

export default CaseStudy;
