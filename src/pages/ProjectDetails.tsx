import { Navigate, useParams } from 'react-router-dom';
import CaseStudy from '../components/CaseStudy';
import { projects } from '../data/projects';

function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return <Navigate to="/not-found" replace />;
  }

  return <CaseStudy project={project} />;
}

export default ProjectDetails;
