import { socials } from '../data/profile';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons';

const ICONS = { email: MailIcon, github: GithubIcon, linkedin: LinkedinIcon };

/** Icon-only links to GitHub, LinkedIn (and optionally email). */
const SocialLinks = ({ include = ['github', 'linkedin'], className = '' }) => (
  <ul className={`m-0 flex list-none items-center gap-1 p-0 ${className}`}>
    {socials
      .filter((item) => include.includes(item.id))
      .map((item) => {
        const Icon = ICONS[item.id];
        const external = item.href.startsWith('http');
        return (
          <li key={item.id}>
            <a
              href={item.href}
              className="icon-link"
              aria-label={external ? `${item.label} (opens in a new tab)` : item.label}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <Icon size={19} />
            </a>
          </li>
        );
      })}
  </ul>
);

export default SocialLinks;
