import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { MenuIcon } from './Icons';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-header backdrop-blur-md backdrop-saturate-150">
      <nav aria-label="Primary" className="relative mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-5 md:h-[72px] md:px-8">
        <Link to="/" onClick={close} className="group flex items-center gap-3 rounded-md">
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-md border border-line-strong font-mono text-[0.7rem] font-medium tracking-wide text-accent-ink transition-colors duration-200 group-hover:border-accent ocean:border-transparent ocean:bg-[image:var(--btn-primary-bg)] ocean:text-on-accent"
          >
            MH
          </span>
          <span className="font-display text-[1.1rem] font-semibold tracking-tight text-ink">Minh Huy Thai</span>
        </Link>

        <div className="flex items-center gap-2 md:gap-5">
          <ul className="m-0 hidden list-none items-center gap-1 p-0 md:flex">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className="nav-link">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <span aria-hidden="true" className="hidden h-6 w-px bg-line md:block" />
          <ThemeToggle />

          <button
            type="button"
            className="-mr-2 grid h-11 w-11 place-items-center rounded-md text-ink-soft transition-colors hover:text-accent-ink md:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            <MenuIcon open={isOpen} size={22} />
          </button>
        </div>

        <ul
          id="mobile-menu"
          hidden={!isOpen}
          className="absolute inset-x-0 top-full m-0 list-none border-b border-line bg-surface px-5 py-3 shadow-[var(--shadow)] md:hidden"
        >
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                onClick={close}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-md px-3 py-3 font-semibold transition-colors duration-200 hover:bg-tag ${
                    isActive ? 'text-accent-ink' : 'text-ink-soft'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
