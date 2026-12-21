import { Link } from 'react-router-dom';
import { experience } from '../data/profile';
import { getProject } from '../data/projects';

/** Vertical timeline of project experience, most recent first. */
const ExperienceTimeline = () => (
  <ol className="relative m-0 list-none p-0 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-line">
    {experience.map((item) => {
      const project = getProject(item.slug);
      return (
        <li key={item.slug} className="relative pb-9 pl-9 last:pb-0">
          <span
            aria-hidden="true"
            className="absolute left-0 top-[0.4rem] h-[11px] w-[11px] rounded-full border-2 border-accent bg-bg ocean:shadow-[0_0_10px_var(--accent)]"
          />
          <p className="m-0 font-mono text-[0.78rem] tracking-[0.04em] text-ink-soft">{item.period}</p>
          <h3 className="mt-1.5 mb-0 text-[1.08rem] font-semibold text-ink">
            {item.role} ·{' '}
            {project.featured ? (
              <Link to={`/projects/${project.slug}`} className="text-link">
                {project.title}
              </Link>
            ) : (
              <span>{project.title}</span>
            )}
          </h3>
          <p className="body-copy mt-1.5 mb-0 max-w-[62ch] text-[0.95rem]">{project.summary}</p>
        </li>
      );
    })}
  </ol>
);

export default ExperienceTimeline;
