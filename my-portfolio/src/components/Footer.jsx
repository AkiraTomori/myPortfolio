import { profile } from '../data/profile';
import SocialLinks from './SocialLinks';

const Footer = () => (
  <footer className="relative z-[1] border-t border-line">
    <div className="mx-auto flex max-w-[1160px] flex-col gap-4 px-5 py-8 text-sm text-ink-soft md:flex-row md:items-center md:justify-between md:px-8">
      <p className="m-0">
        © {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind CSS.
      </p>
      <SocialLinks include={['email', 'github', 'linkedin']} className="-ml-3 md:ml-0 md:-mr-3" />
    </div>
  </footer>
);

export default Footer;
