import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import SectionHeading from '../components/SectionHeading';
import { FeaturedProjectList } from '../components/ProjectShowcase';
import SkillGroup from '../components/SkillGroup';
import ContactSection from '../components/ContactSection';
import { ArrowRightIcon } from '../components/Icons';
import { focusAreas } from '../data/profile';
import { featuredProjects } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';

const Home = () => {
  usePageTitle();

  return (
    <>
      <HeroSection />

      <section aria-labelledby="focus-title" className="mt-28 md:mt-36">
        <SectionHeading id="focus-title" index="01" eyebrow="Focus" title="What I work on" />
        <ol className="m-0 grid list-none gap-x-8 border-t border-line p-0 sm:grid-cols-2 lg:grid-cols-5">
          {focusAreas.map((area, i) => (
            <li key={area.title} className="border-b border-line py-7 lg:border-b-0">
              <span className="font-mono text-[0.75rem] text-accent-ink" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 mb-0 text-[1.05rem] font-bold text-ink">{area.title}</h3>
              <p className="mt-2 mb-0 text-[0.93rem] leading-relaxed text-ink-soft">{area.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="featured-title" className="mt-28 md:mt-36">
        <SectionHeading
          id="featured-title"
          index="02"
          eyebrow="Selected work"
          title="Featured projects"
          description="Three projects that show how I approach backend design, AI reliability and systems under load."
          action={
            <Link to="/projects" className="text-link inline-flex items-center gap-2">
              All projects <ArrowRightIcon size={16} />
            </Link>
          }
        />
        <FeaturedProjectList projects={featuredProjects} />
      </section>

      <section aria-labelledby="skills-title" className="mt-28 md:mt-36">
        <SectionHeading id="skills-title" index="03" eyebrow="Toolkit" title="Technical skills" />
        <SkillGroup />
      </section>

      <div className="mt-28 md:mt-36">
        <ContactSection />
      </div>
    </>
  );
};

export default Home;
