import { useState } from 'react';
import { profile, socials } from '../data/profile';
import { ArrowUpRightIcon, CheckIcon, CopyIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons';

const ICONS = { email: MailIcon, github: GithubIcon, linkedin: LinkedinIcon };

const CopyEmailButton = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" onClick={copy} className="btn btn-ghost">
      {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
      {copied ? 'Copied' : 'Copy email'}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </button>
  );
};

/** Contact channels as large editorial rows. */
export const ContactList = () => (
  <ul className="m-0 list-none border-t border-line p-0">
    {socials.map((item) => {
      const Icon = ICONS[item.id];
      const external = item.href.startsWith('http');
      return (
        <li key={item.id} className="border-b border-line">
          <a
            href={item.href}
            {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
            className="sweep group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 py-6 md:grid-cols-[10rem_minmax(0,1fr)_auto] md:px-4 md:hover:bg-surface"
          >
            <span className="flex items-center gap-3 text-ink-soft">
              <Icon size={20} />
              <span className="eyebrow hidden text-ink-soft md:inline">{item.label}</span>
            </span>
            <span className="min-w-0 break-words font-display text-[clamp(1.05rem,2.4vw,1.6rem)] font-medium tracking-tight text-ink transition-colors group-hover:text-accent-ink">
              <span className="sr-only md:hidden">{item.label}: </span>
              {item.value}
            </span>
            <ArrowUpRightIcon
              size={20}
              className="text-ink-soft transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink"
            />
            {external && <span className="sr-only">(opens in a new tab)</span>}
          </a>
        </li>
      );
    })}
  </ul>
);

/** Closing call to action used at the bottom of Home and on Contact. */
const ContactSection = ({ title = 'Have a role or a project in mind?', compact = false }) => (
  <section
    aria-labelledby="contact-cta"
    className="relative overflow-hidden rounded-xl border border-line bg-surface px-6 py-12 shadow-[var(--shadow)] md:px-12 md:py-16 ocean:bg-[linear-gradient(135deg,var(--surface-2),var(--surface))]"
  >
    <svg
      aria-hidden="true"
      viewBox="0 0 400 80"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-16 w-full ocean:block"
    >
      <path d="M0 40 Q50 22 100 40 T200 40 T300 40 T400 40 V80 H0 Z" fill="var(--accent)" opacity="0.12" />
    </svg>
    <div className="relative grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
      <div>
        <p className="eyebrow m-0">Contact</p>
        <h2 id="contact-cta" className="display-md mt-4 mb-0 max-w-[20ch]">
          {title}
        </h2>
        {!compact && (
          <p className="body-copy mt-4 mb-0 max-w-[52ch]">
            Email is the fastest way to reach me.
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        <a href={`mailto:${profile.email}`} className="btn btn-primary">
          <MailIcon size={17} />
          Email me
        </a>
        <CopyEmailButton />
      </div>
    </div>
  </section>
);

export default ContactSection;
