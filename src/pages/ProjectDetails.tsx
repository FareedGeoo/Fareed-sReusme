import { Navigate, useParams } from 'react-router-dom';
import CaseStudy from '../components/CaseStudy';
import SeoHead from '../components/SeoHead';
import { siteConfig } from '../data/config';
import { projects } from '../data/projects';
import { getProjectDescription } from '../data/seo';

function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return <Navigate to="/not-found" replace />;
  }

  return (
    <>
      <SeoHead
        description={getProjectDescription(project, siteConfig)}
        pathname={`/projects/${project.slug}/`}
        title={`${project.title} — ${siteConfig.name}`}
      />
      <CaseStudy project={project} />
    </>
  );
}

export default ProjectDetails;
