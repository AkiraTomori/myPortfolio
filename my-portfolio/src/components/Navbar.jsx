import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <header className="sticky top-0 z-50 w-full bg-[#0a0a0a]/80 backdrop-blur-md border-b border-line">
            <nav className="max-w-[1120px] mx-auto px-5 h-[80px] flex items-center justify-between" aria-label="Primary">
                <Link to="/" className="font-display text-[1.15rem] uppercase tracking-wider text-ink hover:text-accent-ink transition-colors duration-200">
                    Minh Huy Thai
                </Link>

                <ul className="hidden md:flex items-center gap-6 text-[0.95rem] font-medium text-ink-soft m-0 p-0">
                    <li>
                        <Link to="/" className="hover:text-accent-ink hover:bg-soft-tag px-3 py-2 rounded-full transition-all duration-300">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link to="/about" className="hover:text-accent-ink hover:bg-soft-tag px-3 py-2 rounded-full transition-all duration-300">
                            About
                        </Link>
                    </li>
                    <li>
                        <Link to="/projects" className="hover:text-accent-ink hover:bg-soft-tag px-3 py-2 rounded-full transition-all duration-300">
                            Projects
                        </Link>
                    </li>
                    <li>
                        <Link to="/contact" className="hover:text-accent-ink hover:bg-soft-tag px-3 py-2 rounded-full transition-all duration-300">
                            Contact
                        </Link>
                    </li>
                </ul>
                
                <button className="md:hidden text-ink-soft hover:text-accent-ink transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                    </svg>
                </button>
            </nav>
        </header>
    );
};

export default Navbar;
