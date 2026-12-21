import { Link } from 'react-router-dom';
import ProjectVisual from './ProjectVisual';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';

export const ProjectLinks = ({ links, className = '' }) => (
  <ul className={`m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 ${className}`}>
    {links.map((link) => (
      <li key={link.url}>
        <a
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-ink-soft transition-colors hover:text-accent-ink"
        >
          {link.label}
          <ArrowUpRightIcon size={15} />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </li>
    ))}
  </ul>
);

export const StackList = ({ stack, className = '' }) => (
  <ul className={`m-0 flex list-none flex-wrap gap-2 p-0 ${className}`} aria-label="Tech stack">
    {stack.map((item) => (
      <li key={item} className="tag">
        {item}
      </li>
    ))}
  </ul>
);

/** Compact "key results" strip: big figures with short labels. */
export const ResultList = ({ results, limit, className = '' }) => (
  <dl className={`m-0 grid grid-cols-2 gap-x-6 gap-y-5 ${className}`}>
    {results.slice(0, limit).map((result) => (
      <div key={result.label} className="border-l-2 border-accent pl-4">
        <dt className="font-display text-[1.6rem] leading-none font-medium tracking-tight text-ink">{result.value}</dt>
        <dd className="m-0 mt-2 text-[0.85rem] leading-snug text-ink-soft">{result.label}</dd>
      </div>
    ))}
  </dl>
);

/** Large showcase entry used for the three featured projects on /projects. */
const ProjectCard = ({ project, index }) => (
  <article
    aria-labelledby={`project-${project.slug}`}
    className="grid gap-8 border-t border-line py-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 md:py-16"
  >
    <Link
      to={`/projects/${project.slug}`}
      tabIndex={-1}
      aria-hidden="true"
      className="group block self-start transition-transform duration-500 hover:-translate-y-1"
    >
      <ProjectVisual project={project} index={index} className="aspect-[5/4]" />
    </Link>

    <div>
      <p className="eyebrow m-0">
        {project.role} · {project.period}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
        <h3 id={`project-${project.slug}`} className="display-md m-0">
          <Link to={`/projects/${project.slug}`} className="transition-colors hover:text-accent-ink">
            {project.title}
          </Link>
        </h3>
        {project.badge && <span className="badge">{project.badge}</span>}
      </div>

      <p className="body-copy mt-4 mb-0 max-w-[60ch]">{project.summary}</p>

      {project.results ? (
        <ResultList results={project.results} limit={2} className="mt-8 max-w-[34rem]" />
      ) : (
        <ul className="m-0 mt-8 grid list-none gap-3 p-0">
          {project.keyPoints.map((point) => (
            <li key={point} className="border-l-2 border-accent pl-4 font-semibold text-ink">
              {point}
            </li>
          ))}
        </ul>
      )}

      <StackList stack={project.stack} className="mt-8" />

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link to={`/projects/${project.slug}`} className="btn btn-ghost">
          Read case study
          <span className="sr-only">: {project.title}</span>
          <ArrowRightIcon size={16} className="icon-shift" />
        </Link>
        <ProjectLinks links={project.links} />
      </div>
    </div>
  </article>
);

export default ProjectCard;
