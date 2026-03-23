import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <header className="navbar-wrap">
            <nav className="navbar" aria-label="Primary">
                <Link to="/" className="brand" end>
                    Minh Huy Thai
                </Link>

                <ul className="nav-links">
                    <li>
                        <Link to="/" end>
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link to="/about">
                            About
                        </Link>
                    </li>
                    <li>
                        <Link to="/projects">
                            Projects
                        </Link>
                    </li>
                    <li>
                        <Link to="/contact">
                            Contact
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Navbar;