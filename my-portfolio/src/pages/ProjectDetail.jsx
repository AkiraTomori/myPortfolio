import { Link, useParams } from 'react-router-dom';
import ProjectVisual from '../components/ProjectVisual';
import { ProjectLinks, ResultList, StackList } from '../components/ProjectCard';
import { ArrowLeftIcon, ArrowRightIcon } from '../components/Icons';
import { featuredProjects, getProject } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';
import NotFound from './NotFound';

const DetailBlock = ({ id, title, children }) => (
  <section aria-labelledby={id} className="grid gap-6 border-t border-line py-10 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12 md:py-14">
    <h2 id={id} className="m-0 font-display text-[1.45rem] font-medium tracking-tight text-ink">
      {title}
    </h2>
    <div className="min-w-0">{children}</div>
  </section>
);

/** A screenshot with its caption; opens the full-size image in a new tab. */
const Shot = ({ image, className = '' }) => (
  <figure className={`m-0 ${className}`}>
    <a
      href={image.src}
      target="_blank"
      rel="noreferrer"
      className="group block overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow)] transition-colors hover:border-accent ocean:ring-1 ocean:ring-accent/20"
    >
      <img
        src={image.src}
        alt={image.alt}
       
        loading="lazy"
        decoding="async"
        className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.01]"
      />
      <span className="sr-only">(open full-size image in a new tab)</span>
    </a>
    <figcaption className="mt-3 text-[0.88rem] leading-relaxed text-ink-soft">
      {image.caption}
      {image.creditUrl && (
        <>
          {' '}
          <a href={image.creditUrl} target="_blank" rel="noreferrer" className="text-link font-medium">
            Source
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </>
      )}
    </figcaption>
  </figure>
);

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProject(slug);
  const index = featuredProjects.findIndex((item) => item.slug === slug);
  usePageTitle(project?.title ?? 'Not found');

  // Only featured projects have a case study; others are listed on /projects.
  if (!project || index === -1) return <NotFound />;

  const next = featuredProjects[(index + 1) % featuredProjects.length];
  const [cover, ...moreImages] = project.images ?? [];
  const hasImages = Boolean(cover);
  const meta = [
    { label: 'Role', value: project.role },
    { label: 'Timeline', value: project.period },
    { label: 'Team', value: project.team },
  ];

  return (
    <article aria-labelledby="project-title">
      <Link to="/projects" className="inline-flex items-center gap-2 text-[0.92rem] font-semibold text-ink-soft transition-colors hover:text-accent-ink">
        <ArrowLeftIcon size={16} />
        All projects
      </Link>

      <header
        className={`mt-10 grid gap-10 md:items-end md:gap-14 ${
          hasImages ? '' : 'md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]'
        }`}
      >
        <div>
          <p className="eyebrow m-0">Case study · {String(index + 1).padStart(2, '0')}</p>
          <h1 id="project-title" className="display-lg mt-5 mb-0">
            {project.title}
          </h1>
          {project.badge && <span className="badge mt-5">{project.badge}</span>}
          <p className="lead mt-6 mb-0 max-w-[60ch]">{project.summary}</p>
          <ProjectLinks links={project.links} className="mt-7" />
        </div>
        {!hasImages && <ProjectVisual project={project} index={index + 1} className="aspect-[5/4]" />}
      </header>

      {hasImages && <Shot image={cover} className="mt-12" />}

      <dl className="mt-14 grid border-t border-line sm:grid-cols-3">
        {meta.map((item, i) => (
          <div key={item.label} className={`border-b border-line py-5 sm:border-b-0 ${i > 0 ? 'sm:border-l sm:pl-6' : ''} sm:pr-6`}>
            <dt className="eyebrow">{item.label}</dt>
            <dd className="m-0 mt-2 font-semibold text-ink">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        {project.results && (
          <DetailBlock id="results" title="Results">
            <ResultList results={project.results} className="md:grid-cols-4 md:gap-x-8" />
          </DetailBlock>
        )}

        <DetailBlock id="contributions" title="Key contributions">
          <ol className="m-0 grid list-none gap-6 p-0 [counter-reset:item]">
            {project.highlights.map((item) => (
              <li key={item} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-2 [counter-increment:item]">
                <span aria-hidden="true" className="pt-1 font-mono text-[0.78rem] text-accent-ink before:content-[counter(item,decimal-leading-zero)]" />
                <p className="body-copy m-0 max-w-[70ch]">{item}</p>
              </li>
            ))}
          </ol>
        </DetailBlock>

        {moreImages.length > 0 && (
          <DetailBlock id="screenshots" title="Screenshots">
            <div className="grid gap-8 sm:grid-cols-2">
              {moreImages.map((image) => (
                <Shot key={image.src} image={image} />
              ))}
            </div>
          </DetailBlock>
        )}

        <DetailBlock id="stack" title="Tech stack">
          <StackList stack={project.stack} />
        </DetailBlock>
      </div>

      <nav aria-label="Next case study" className="border-t border-line pt-10">
        <Link
          to={`/projects/${next.slug}`}
          className="sweep group flex items-center justify-between gap-6 rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent md:p-8"
        >
          <span>
            <span className="eyebrow block text-ink-soft">Next case study</span>
            <span className="mt-2 block font-display text-[1.6rem] font-medium tracking-tight text-ink group-hover:text-accent-ink">
              {next.title}
            </span>
          </span>
          <ArrowRightIcon size={22} className="shrink-0 text-ink-soft transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent-ink" />
        </Link>
      </nav>
    </article>
  );
};

export default ProjectDetail;
