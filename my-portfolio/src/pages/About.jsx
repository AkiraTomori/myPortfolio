import { Link } from 'react-router-dom';
import ExperienceTimeline from '../components/ExperienceTimeline';
import SkillGroup from '../components/SkillGroup';
import { awards, education } from '../data/profile';
import { getProject } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';

/** Two-column editorial row: numbered label on the left, content on the right. */
const AboutBlock = ({ id, index, title, children }) => (
  <section aria-labelledby={id} className="grid gap-6 border-t border-line py-12 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12 md:py-16">
    <div>
      <p className="eyebrow m-0 text-ink-soft">{index}</p>
      <h2 id={id} className="mt-3 mb-0 font-display text-[1.6rem] font-medium tracking-tight text-ink md:sticky md:top-28">
        {title}
      </h2>
    </div>
    <div className="min-w-0">{children}</div>
  </section>
);

const About = () => {
  usePageTitle('About');

  return (
    <>
      <header className="max-w-[52rem] pb-12 md:pb-16">
        <p className="eyebrow m-0">About</p>
        <h1 className="display-lg mt-5 mb-0">
          Passionate about <em>stable systems</em> and cloud infrastructure.
        </h1>
        <p className="lead mt-6 mb-0 max-w-[60ch]">
          I enjoy turning complex requirements into scalable backend architectures and full-stack
          applications, from API design and data modeling to deployment.
        </p>
      </header>

      <AboutBlock id="intro" index="01" title="Introduction">
        <div className="grid max-w-[64ch] gap-5">
          <p className="body-copy m-0 text-[1.05rem]">
            I'm Minh Huy Thai, an Information Technology student at the University of Science,
            VNU-HCM, with a strong foundation in full-stack development. My work centres on
            RESTful API design, database modeling and concurrent workflows that stay correct under
            load.
          </p>
          <p className="body-copy m-0 text-[1.05rem]">
            I care about how systems behave when things go wrong. That shows up in my projects as
            rule-based guardrails around LLMs, transactional outboxes, rate limiting and
            observability. I want to keep deepening my expertise in DevOps automation, cloud
            computing and scalable backend architecture.
          </p>
        </div>
      </AboutBlock>

      <AboutBlock id="education" index="02" title="Education">
        <p className="m-0 font-mono text-[0.78rem] tracking-[0.04em] text-ink-soft">{education.period}</p>
        <h3 className="mt-2 mb-0 text-[1.2rem] font-semibold text-ink">{education.degree}</h3>
        <p className="body-copy mt-1 mb-0">{education.school}</p>
      </AboutBlock>

      <AboutBlock id="experience" index="03" title="Project experience">
        <ExperienceTimeline />
      </AboutBlock>

      <AboutBlock id="skills" index="04" title="Technical skills">
        <SkillGroup columns="md:grid-cols-2" />
      </AboutBlock>

      <AboutBlock id="awards" index="05" title="Awards">
        <ul className="m-0 grid list-none gap-8 p-0">
          {awards.map((award) => {
            const project = getProject(award.projectSlug);
            return (
              <li key={award.title}>
                <p className="m-0 font-mono text-[0.78rem] tracking-[0.04em] text-ink-soft">{award.date}</p>
                <h3 className="mt-2 mb-0 text-[1.2rem] font-semibold text-ink">{award.title}</h3>
                <p className="body-copy mt-1 mb-0 max-w-[62ch]">{award.detail}</p>
                {project && (
                  <Link to={`/projects/${project.slug}`} className="text-link mt-3 inline-block">
                    Read the {project.title} case study
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </AboutBlock>
    </>
  );
};

export default About;
