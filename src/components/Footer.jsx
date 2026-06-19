// components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
    return (
        <footer className="faculty-footer">
            <div className="footer-container">

                {/* Column 1: Logo & About */}
                <div className="footer-col">
                    <h3>Faculty of Engineering</h3>
                    <p>
                        Abia State University, Uturu<br />
                        PMB 2000, Uturu, Abia State, Nigeria
                    </p>
                    <p>© {new Date().getFullYear()} Faculty of Engineering, ABSU</p>
                </div>

                {/* Column 2: Quick Links */}
                <div className="footer-col">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About Faculty</Link></li>
                        <li><Link to="/departments">Departments</Link></li>
                        <li><Link to="/research">Research</Link></li>
                        <li><Link to="/news">News & Events</Link></li>
                        <li><Link to="/staff-directory">Staff Directory</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                    </ul>
                </div>

                {/* Column 3: Important Info */}
                <div className="footer-col">
                    <h4>Resources</h4>
                    <ul>
                        <li><Link to="/academic-calendar">Academic Calendar</Link></li>
                        <li><Link to="/student-handbook">Student Handbook</Link></li>
                        <li><Link to="/siwes-guidelines">SIWES Guidelines</Link></li>
                        <li><Link to="/library">Library Access</Link></li>
                        <li><a href="/brochure.pdf">Faculty Brochure (PDF)</a></li>
                        <li><Link to="/alumni">Alumni Portal</Link></li>
                    </ul>
                </div>

                {/* Column 4: Contact & Admin Access */}
                <div className="footer-col">
                    <h4>Contact & Support</h4>
                    <ul className="contact-list">
                        <li>📞 +234 123 456 7890</li>
                        <li>✉️ <a href="mailto:faculty.engineering@abiastate.edu.ng">
                            faculty.engineering@abiastate.edu.ng
                        </a></li>
                        <li>📍 Dean's Office, Faculty of Engineering, ABSU Uturu</li>
                    </ul>

                    {/* Admin Access Button - Navigates to Admin Login */}
                    <div className="portal-button">
                        <Link to="/admin/login" className="btn-portal">
                           Admin Access
                        </Link>
                    </div>
                </div>
            </div>

            {/* Bottom Bar: Accreditation & Copyright */}
            <div className="footer-bottom">
                <div className="footer-bottom-container">
                    <p>
                        Accredited by NUC & COREN | © {new Date().getFullYear()} Faculty of Engineering,
                        Abia State University. All rights reserved.
                    </p>
                    <p className="developer-credit">
                        <Link to="/privacy-policy">Privacy Policy</Link> |
                        <Link to="/terms">Terms of Use</Link> |
                        Designed for ABSU Engineering
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;