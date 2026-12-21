import { Link } from 'react-router-dom';
import { awards, education, profile } from '../data/profile';
import HeroArt from './HeroArt';
import SocialLinks from './SocialLinks';
import { ArrowRightIcon } from './Icons';

const facts = [
  { label: 'Education', value: education.degree, detail: `${education.school} · ${education.period}` },
  { label: 'Recognition', value: awards[0].title.replace(' (Student Track)', ''), detail: 'Student Track · with ScamShield Ops' },
  { label: 'Main stack', value: 'Node.js, React, PostgreSQL', detail: 'Plus Docker, Kubernetes, AWS and GCP' },
];

const HeroSection = () => (
  <section aria-labelledby="hero-title">
    <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-14">
      <div>
        <p className="m-0 font-display text-[1.2rem] font-semibold tracking-tight text-ink">{profile.name}</p>
        <p className="eyebrow mt-2 mb-0">
          {profile.role} <span className="text-line-strong">|</span> {profile.focus}
        </p>

        <h1 id="hero-title" className="display-xl mt-7 mb-0">
          Building <em>reliable systems</em> and meaningful products.
        </h1>

        <p className="lead mt-7 mb-0 max-w-[58ch]">
          I'm an Information Technology student at the University of Science, VNU-HCM, building backend
          services and full-stack applications. I care about system architecture, AI-powered features
          that behave predictably, and the DevOps work that keeps them reliable in production.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link to="/projects" className="btn btn-primary">
            View projects
            <ArrowRightIcon size={17} className="icon-shift" />
          </Link>
          <Link to="/contact" className="btn btn-ghost">
            Get in touch
          </Link>
          <span aria-hidden="true" className="mx-1 hidden h-6 w-px bg-line sm:block" />
          <SocialLinks />
        </div>
      </div>

      <HeroArt />
    </div>

    <dl className="mt-16 grid border-t border-line md:mt-20 md:grid-cols-3">
      {facts.map((fact, i) => (
        <div
          key={fact.label}
          className={`border-b border-line py-6 md:border-b-0 ${i > 0 ? 'md:border-l md:pl-8' : ''} md:pr-8`}
        >
          <dt className="eyebrow">{fact.label}</dt>
          <dd className="m-0 mt-3 font-semibold text-ink">{fact.value}</dd>
          <dd className="m-0 mt-1 text-[0.92rem] leading-relaxed text-ink-soft">{fact.detail}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default HeroSection;
