import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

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

    // The router keeps the scroll position, so start each page from the top.
    const handleNavigate = () => {
        setIsOpen(false);
        window.scrollTo(0, 0);
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-[#0a0a0a]/80 backdrop-blur-md border-b border-line">
            <nav className="max-w-[1120px] mx-auto px-5" aria-label="Primary">
                <div className="h-[80px] flex items-center justify-between">
                    <Link to="/" onClick={handleNavigate} className="font-display text-[1.15rem] uppercase tracking-wider text-ink hover:text-accent-ink transition-colors duration-200">
                        Minh Huy Thai
                    </Link>

                    <ul className="hidden md:flex items-center gap-6 text-[0.95rem] font-medium text-ink-soft m-0 p-0">
                        {navItems.map((item) => (
                            <li key={item.to}>
                                <Link to={item.to} onClick={handleNavigate} className="hover:text-accent-ink hover:bg-soft-tag px-3 py-2 rounded-full transition-all duration-300">
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <button
                        type="button"
                        className="md:hidden -mr-2.5 p-2.5 cursor-pointer text-ink-soft hover:text-accent-ink transition-colors"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isOpen}
                        aria-controls="mobile-menu"
                        onClick={() => setIsOpen((open) => !open)}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16m-7 6h7'} />
                        </svg>
                    </button>
                </div>

                <ul id="mobile-menu" hidden={!isOpen} className="md:hidden absolute inset-x-0 top-full m-0 px-5 py-3 list-none bg-bg-primary border-y border-line font-medium">
                    {navItems.map((item) => (
                        <li key={item.to}>
                            <NavLink
                                to={item.to}
                                end={item.to === '/'}
                                onClick={handleNavigate}
                                className={({ isActive }) => `block px-3 py-3 rounded-xl transition-colors duration-200 hover:text-accent-ink hover:bg-soft-tag ${isActive ? 'text-accent-ink' : 'text-ink-soft'}`}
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
