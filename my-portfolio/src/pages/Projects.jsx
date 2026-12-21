import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import { OtherProjectList } from '../components/ProjectShowcase';
import { featuredProjects, otherProjects } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';

const Projects = () => {
  usePageTitle('Projects');

  return (
    <>
      <header className="max-w-[52rem] pb-6 md:pb-10">
        <p className="eyebrow m-0">Projects</p>
        <h1 className="display-lg mt-5 mb-0">
          Selected work and <em>practical builds</em>.
        </h1>
        <p className="lead mt-6 mb-0 max-w-[60ch]">
          These projects show how I approach backend engineering, system design and reliability.
          Each featured project has a case study with my role, contributions and results.
        </p>
      </header>

      <section aria-label="Featured projects">
        {featuredProjects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i + 1} />
        ))}
      </section>

      <section aria-labelledby="more-title" className="mt-16 md:mt-24">
        <SectionHeading
          id="more-title"
          eyebrow="Archive"
          title="More projects"
          description="Earlier coursework and team projects in backend, full-stack and DevOps."
        />
        <OtherProjectList projects={otherProjects} />
      </section>
    </>
  );
};

export default Projects;
