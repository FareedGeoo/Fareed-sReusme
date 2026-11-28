import { siteConfig } from '../data/config';

interface ProjectMockupProps {
  variant: number;
}

function ProjectMockup({ variant }: ProjectMockupProps) {
  return (
    <figure className={`project-mockup project-mockup--${variant}`}>
      <div aria-hidden="true" className="project-mockup__canvas">
        <div className="project-mockup__window">
          <div className="project-mockup__toolbar">
            <span />
            <span />
            <span />
            <i />
          </div>
          <div className="project-mockup__body">
            <div className="project-mockup__sidebar">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="project-mockup__content">
              <i className="project-mockup__heading" />
              <div className="project-mockup__blocks">
                <i />
                <i />
                <i />
              </div>
              <div className="project-mockup__lines">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
        <span className="project-mockup__index">
          {String(variant).padStart(2, '0')}
        </span>
      </div>
      <figcaption>{siteConfig.content.caseStudy.placeholderLabel}</figcaption>
    </figure>
  );
}

export default ProjectMockup;
