import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

const NotFound = () => {
  usePageTitle('Page not found');

  return (
    <section className="max-w-[40rem] py-10">
      <p className="eyebrow m-0">404</p>
      <h1 className="display-lg mt-5 mb-0">This page drifted out to sea.</h1>
      <p className="lead mt-6 mb-0">The address may be mistyped, or the page may have moved.</p>
      <Link to="/" className="btn btn-primary mt-8">
        Back to home
      </Link>
    </section>
  );
};

export default NotFound;
