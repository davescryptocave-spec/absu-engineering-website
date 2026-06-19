// components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu when clicking a link (mobile)
    const handleLinkClick = () => {
        setIsMenuOpen(false);
    };

    // Toggle mobile menu
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
            <div className="navbar__container">

                {/* Logo Section */}
                <div className="navbar__logo">
                    <Link to="/" className="navbar__logo-link" onClick={handleLinkClick}>
                        <span className="navbar__logo-text">
                            <span className="navbar__logo-main">ABSU Engineering</span>
                            <span className="navbar__logo-sub">Faculty of Engineering</span>
                        </span>
                    </Link>
                </div>

                {/* Hamburger Menu Button (Mobile) */}
                <button
                    className={`navbar__hamburger ${isMenuOpen ? 'navbar__hamburger--active' : ''}`}
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                    aria-expanded={isMenuOpen}
                >
                    <span className="navbar__hamburger-line"></span>
                    <span className="navbar__hamburger-line"></span>
                    <span className="navbar__hamburger-line"></span>
                </button>

                {/* Navigation Links */}
                <div className={`navbar__menu ${isMenuOpen ? 'navbar__menu--open' : ''}`}>
                    <ul className="navbar__nav-list">
                        <li className="navbar__nav-item">
                            <NavLink
                                to="/"
                                className={({ isActive }) =>
                                    `navbar__nav-link ${isActive ? 'navbar__nav-link--active' : ''}`
                                }
                                onClick={handleLinkClick}
                                end
                            >
                                <span>Home</span>
                            </NavLink>
                        </li>

                        <li className="navbar__nav-item">
                            <NavLink
                                to="/about"
                                className={({ isActive }) =>
                                    `navbar__nav-link ${isActive ? 'navbar__nav-link--active' : ''}`
                                }
                                onClick={handleLinkClick}
                            >
                                <span>About</span>
                            </NavLink>
                        </li>
                        <li className="navbar__nav-item">
                            <NavLink
                                to="/admissions"
                                className={({ isActive }) =>
                                    `navbar__nav-link ${isActive ? 'navbar__nav-link--active' : ''}`
                                }
                                onClick={handleLinkClick}
                            >
                                <span>Admissions</span>
                            </NavLink>
                        </li>

                        <li className="navbar__nav-item navbar__nav-item--dropdown">
                            <NavLink
                                to="/departments"
                                className={({ isActive }) =>
                                    `navbar__nav-link ${isActive ? 'navbar__nav-link--active' : ''}`
                                }
                            >
                                <span>Departments</span>
                                <span className="navbar__dropdown-arrow">▼</span>
                            </NavLink>
                            <ul className="navbar__dropdown-menu">
                                <li><Link to="/departments/civil" onClick={handleLinkClick}>Civil Engineering</Link></li>
                                <li><Link to="/departments/electrical" onClick={handleLinkClick}>Electrical Engineering</Link></li>
                                <li><Link to="/departments/mechanical" onClick={handleLinkClick}>Mechanical Engineering</Link></li>
                                <li><Link to="/departments/agricultural" onClick={handleLinkClick}>Agricultural Engineering</Link></li>
                                <li><Link to="/departments/computer" onClick={handleLinkClick}>Computer Engineering</Link></li>
                            </ul>
                        </li>

                        <li className="navbar__nav-item">
                            <NavLink
                                to="/research"
                                className={({ isActive }) =>
                                    `navbar__nav-link ${isActive ? 'navbar__nav-link--active' : ''}`
                                }
                                onClick={handleLinkClick}
                            >
                                <span>Research</span>
                            </NavLink>
                        </li>

                        <li className="navbar__nav-item">
                            <NavLink
                                to="/news"
                                className={({ isActive }) =>
                                    `navbar__nav-link ${isActive ? 'navbar__nav-link--active' : ''}`
                                }
                                onClick={handleLinkClick}
                            >
                                <span>News</span>
                            </NavLink>
                        </li>

                        <li className="navbar__nav-item">
                            <NavLink
                                to="/staff-directory"
                                className={({ isActive }) =>
                                    `navbar__nav-link ${isActive ? 'navbar__nav-link--active' : ''}`
                                }
                                onClick={handleLinkClick}
                            >
                                <span>Staff</span>
                            </NavLink>
                        </li>

                        <li className="navbar__nav-item">
                            <NavLink
                                to="/contact"
                                className={({ isActive }) =>
                                    `navbar__nav-link ${isActive ? 'navbar__nav-link--active' : ''}`
                                }
                                onClick={handleLinkClick}
                            >
                                <span>Contact</span>
                            </NavLink>
                        </li>
                    </ul>

                    {/* Portal Button */}
                    <div className="navbar__portal">
                        <a
                            href="https://www.portal.abiastateuniversity.edu.ng/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="navbar__portal-btn"
                        >
                            Portal Login
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;