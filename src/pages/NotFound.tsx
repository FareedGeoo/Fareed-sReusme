import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { siteConfig } from '../data/config';

function NotFound() {
  return (
    <>
      <SeoHead
        description="Page not found."
        noindex
        pathname="/not-found/"
        title={`Page not found — ${siteConfig.name}`}
      />
      <section className="not-found" aria-labelledby="not-found-title">
        <h1 id="not-found-title">Page not found</h1>
        <Link to="/">Return home</Link>
      </section>
    </>
  );
}

export default NotFound;
