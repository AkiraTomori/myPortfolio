import { Link } from 'react-router-dom';
import { ProjectLinks } from './ProjectCard';
import { ArrowRightIcon } from './Icons';

/** Editorial index of featured projects (Home): one linked row each. */
export const FeaturedProjectList = ({ projects }) => (
  <ol className="m-0 list-none border-t border-line p-0">
    {projects.map((project, i) => (
      <li key={project.slug} className="border-b border-line">
        <Link
          to={`/projects/${project.slug}`}
          className="sweep group grid gap-x-8 gap-y-3 py-8 transition-colors duration-300 md:grid-cols-[4rem_minmax(0,1fr)_auto] md:items-start md:px-4 md:hover:bg-surface md:py-9"
        >
          <span className="font-mono text-sm text-ink-soft md:pt-2.5" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <h3 className="m-0 font-display text-[1.65rem] font-medium tracking-tight text-ink transition-colors group-hover:text-accent-ink">
                {project.title}
              </h3>
              {project.badge && <span className="badge">{project.badge}</span>}
            </div>
            <p className="body-copy mt-2 mb-0 max-w-[68ch]">{project.summary}</p>
            <p className="mt-3 mb-0 text-[0.92rem] font-semibold text-ink">
              <span className="text-accent-ink" aria-hidden="true">↳ </span>
              {project.headline}
            </p>
          </div>
          <span className="hidden h-11 w-11 self-center place-items-center rounded-full border border-line text-ink-soft transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent md:grid">
            <ArrowRightIcon size={18} />
          </span>
          <span className="sr-only">Read the {project.title} case study</span>
        </Link>
      </li>
    ))}
  </ol>
);

/** Secondary projects: concise two-column index with direct links. */
export const OtherProjectList = ({ projects }) => (
  <ul className="m-0 grid list-none gap-x-12 p-0 md:grid-cols-2">
    {projects.map((project) => (
      <li key={project.slug} className="border-t border-line py-8">
        <article aria-labelledby={`other-${project.slug}`}>
          <p className="eyebrow m-0 text-ink-soft">
            {project.role} · {project.period}
          </p>
          <h3 id={`other-${project.slug}`} className="mt-3 mb-0 font-display text-[1.4rem] font-medium tracking-tight text-ink">
            {project.title}
          </h3>
          <p className="body-copy mt-2 mb-0">{project.summary}</p>
          <p className="mt-4 mb-0 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-accent-ink">
            {project.stack.join(' · ')}
          </p>
          <ProjectLinks links={project.links} className="mt-4" />
        </article>
      </li>
    ))}
  </ul>
);
