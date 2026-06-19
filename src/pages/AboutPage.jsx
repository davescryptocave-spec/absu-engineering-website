// pages/AboutPage.jsx
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './AboutPage.css';

function AboutPage() {
    return (
        <div className="about-page">
            <Navbar />
            {/* Hero Section */}
            <section className="about__hero">
                <div className="about__hero-overlay">
                    <div className="about__hero-content">
                        <h1 className="about__hero-title animate-slide-down">About the Faculty of Engineering</h1>
                        <p className="about__hero-subtitle animate-slide-up">
                            Excellence in Engineering Education, Research, and Innovation for Abia State and Beyond
                        </p>
                    </div>
                </div>
            </section>

            {/* Welcome Section */}
            <section className="about__section about__section--welcome">
                <div className="about__container">
                    <div className="about__welcome-grid">
                        <div className="about__welcome-text">
                            <h2 className="about__section-title">
                                Welcome Message from the Dean
                            </h2>
                            <div className="about__dean-message">
                                <p>
                                    On behalf of the faculty staff, I am delighted to welcome you to the
                                    <strong> Faculty of Engineering, Abia State University (ABSU)</strong>.
                                    Our faculty is dedicated to producing world-class engineers who will drive
                                    technological advancement and economic development in Abia State, Nigeria,
                                    and the global community.
                                </p>
                                <p>
                                    Since our establishment, we have remained committed to academic excellence,
                                    cutting-edge research, and industry collaboration. Our graduates are equipped
                                    with the technical expertise, problem-solving skills, and ethical values
                                    necessary to excel in their chosen engineering fields.
                                </p>
                                <p>
                                    We invite you to explore our programs, meet our distinguished faculty,
                                    and discover why ABSU Engineering is the right choice for your engineering education.
                                </p>
                                <div className="about__dean-signature">
                                    <p className="about__dean-name">Prof. [Dean's Name]</p>
                                    <p className="about__dean-title">Dean, Faculty of Engineering, ABSU</p>
                                </div>
                            </div>
                        </div>
                        <div className="about__welcome-image">
                            <div className="about__image-placeholder">
                                <img
                                    src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80"
                                    alt="ABSU Faculty of Engineering Building"
                                    className="about__faculty-image"
                                />
                                <div className="about__image-caption">
                                    <p>Faculty of Engineering Complex, ABSU Uturu</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About ABSU Section */}
            <section className="about__section about__section--history">
                <div className="about__container">
                    <h2 className="about__section-title about__section-title--centered">
                        About Abia State University
                    </h2>
                    <div className="about__history-content">
                        <p>
                            <strong>Abia State University (ABSU)</strong> was established in <strong>1981</strong>
                            by the government of old Imo State under the leadership of Governor Sam Mbakwe[citation:1].
                            The university was originally known as Imo State University, Etiti, before being renamed
                            following the creation of Abia State in 1991[citation:1]. Located in <strong>Uturu, Abia State, Nigeria</strong>,
                            ABSU has grown into one of Nigeria's respected institutions of higher learning[citation:1].
                        </p>
                        <p>
                            The university currently comprises <strong>ten (10) faculties</strong> offering a wide range of
                            undergraduate and postgraduate programs across various disciplines[citation:4].
                            These include Agriculture, Arts, Education, Engineering, Environmental Sciences,
                            Law, Management Sciences, Medicine, and Natural Sciences[citation:4].
                        </p>
                        <p>
                            ABSU has consistently demonstrated commitment to quality education, receiving commendation
                            from the National Universities Commission (NUC) for its administrative prowess,
                            infrastructural development, and research-oriented policies[citation:3].
                        </p>
                    </div>
                </div>
            </section>

            {/* Faculty Overview Section */}
            <section className="about__section about__section--overview">
                <div className="about__container">
                    <h2 className="about__section-title about__section-title--centered">
                        Faculty of Engineering Overview
                    </h2>
                    <div className="about__stats-grid">
                        <div className="about__stat-card">
                            <div className="about__stat-number">5+</div>
                            <div className="about__stat-label">Engineering Departments</div>
                        </div>
                        <div className="about__stat-card">
                            <div className="about__stat-number">5-Years</div>
                            <div className="about__stat-label">Standard Program Duration</div>
                        </div>
                        <div className="about__stat-card">
                            <div className="about__stat-number">B.Eng</div>
                            <div className="about__stat-label">Degree Awarded</div>
                        </div>
                        <div className="about__stat-card">
                            <div className="about__stat-number">NUC</div>
                            <div className="about__stat-label">Accredited Programs</div>
                        </div>
                    </div>
                    <div className="about__overview-text">
                        <p>
                            The <strong>Faculty of Engineering at ABSU</strong> was established to address the growing need
                            for qualified engineers in Nigeria's industrial and technological sectors[citation:5].
                            The faculty received formal approval and commenced admissions in the 2016/2017 academic session[citation:5].
                        </p>
                        <p>
                            Our programs are designed to provide students with a <strong>comprehensive engineering education</strong>
                            that combines theoretical foundations with practical applications. Each program spans <strong>five (5) years</strong>,
                            leading to the award of a <strong>Bachelor of Engineering (B.Eng.) degree</strong>[citation:5].
                        </p>
                        <p>
                            The faculty is committed to producing engineers who are not only technically competent
                            but also possess strong leadership qualities, ethical values, and a commitment to service.
                        </p>
                    </div>
                </div>
            </section>

            {/* Departments Section with Images */}
            <section className="about__section about__section--departments">
                <div className="about__container">
                    <h2 className="about__section-title about__section-title--centered">
                        Our Departments & Programs
                    </h2>
                    <div className="about__departments-grid">
                        <div className="about__department-card">
                            <div className="about__department-image">
                                <img
                                    src="https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80"
                                    alt="Electrical Engineering Lab"
                                    className="about__dept-img"
                                />
                            </div>
                            <h3 className="about__department-name">Electrical/Electronic Engineering</h3>
                            <p className="about__department-desc">
                                Focuses on power systems, electronics, telecommunications, and control systems.
                            </p>
                            <div className="about__department-accreditation">
                                <span className="about__accreditation-badge">Interim Accreditation</span>
                            </div>
                        </div>

                        <div className="about__department-card">
                            <div className="about__department-image">
                                <img
                                    src="https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80"
                                    alt="Mechanical Engineering Workshop"
                                    className="about__dept-img"
                                />
                            </div>
                            <h3 className="about__department-name">Mechanical Engineering</h3>
                            <p className="about__department-desc">
                                Covers thermodynamics, manufacturing, machine design, and robotics.
                            </p>
                            <div className="about__department-accreditation">
                                <span className="about__accreditation-badge">Interim Accreditation</span>
                            </div>
                        </div>

                        <div className="about__department-card">
                            <div className="about__department-image">
                                <img
                                    src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80"
                                    alt="Computer Engineering Lab"
                                    className="about__dept-img"
                                />
                            </div>
                            <h3 className="about__department-name">Computer Engineering</h3>
                            <p className="about__department-desc">
                                Integrates computer science and electrical engineering for hardware and software systems.
                            </p>
                            <div className="about__department-accreditation">
                                <span className="about__accreditation-badge">Interim Accreditation</span>
                            </div>
                        </div>

                        <div className="about__department-card">
                            <div className="about__department-image">
                                <img
                                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80"
                                    alt="ICT Laboratory"
                                    className="about__dept-img"
                                />
                            </div>
                            <h3 className="about__department-name">Information & Communication Technology</h3>
                            <p className="about__department-desc">
                                Focuses on ICT infrastructure, networking, data management, and digital solutions.
                            </p>
                            <div className="about__department-accreditation">
                                <span className="about__accreditation-badge about__accreditation-badge--full">Full Accreditation</span>
                            </div>
                        </div>

                        <div className="about__department-card">
                            <div className="about__department-image">
                                <img
                                    src="https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80"
                                    alt="Surveying Equipment"
                                    className="about__dept-img"
                                />
                            </div>
                            <h3 className="about__department-name">Surveying & Geo-Informatics</h3>
                            <p className="about__department-desc">
                                Covers land surveying, mapping, geographic information systems (GIS), and remote sensing.
                            </p>
                            <div className="about__department-accreditation">
                                <span className="about__accreditation-badge">Interim Accreditation</span>
                            </div>
                        </div>

                        <div className="about__department-card">
                            <div className="about__department-image">
                                <img
                                    src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80"
                                    alt="Civil Engineering Construction"
                                    className="about__dept-img"
                                />
                            </div>
                            <h3 className="about__department-name">Civil Engineering</h3>
                            <p className="about__department-desc">
                                Structural design, construction management, water resources, and transportation engineering.
                            </p>
                            <div className="about__department-accreditation">
                                <span className="about__accreditation-badge">Pending</span>
                            </div>
                        </div>
                    </div>
                    <p className="about__note">
                        * Chemical Engineering program is also available within the faculty structure[citation:4]
                    </p>
                </div>
            </section>

            {/* Accreditation Section */}
            <section className="about__section about__section--accreditation">
                <div className="about__container">
                    <h2 className="about__section-title about__section-title--centered">
                        Accreditation & Recognition
                    </h2>
                    <div className="about__accreditation-content">
                        <div className="about__accreditation-card">
                            <h3>NUC Accreditation Status</h3>
                            <p>
                                In the <strong>October/November 2021 NUC accreditation exercise</strong>,
                                Abia State University was commended as one of the best-performing universities in Nigeria[citation:3].
                            </p>
                            <ul className="about__accreditation-list">
                                <li><strong>Information & Communication Technology</strong> - Full Accreditation</li>
                                <li><strong>Computer Engineering</strong> - Interim Accreditation</li>
                                <li><strong>Mechanical Engineering</strong> - Interim Accreditation</li>
                                <li><strong>Electrical/Electronics Engineering</strong> - Interim Accreditation</li>
                            </ul>
                            <p className="about__accreditation-note">
                                Full accreditation programs are revisited after five (5) years, while interim accreditation
                                programs are revisited after two (2) years[citation:3].
                            </p>
                        </div>
                        <div className="about__accreditation-card">
                            <h3>Professional Recognition</h3>
                            <p>
                                Graduates of our engineering programs are eligible for professional registration with:
                            </p>
                            <ul>
                                <li><strong>COREN</strong> - Council for the Regulation of Engineering in Nigeria</li>
                                <li><strong>NSE</strong> - Nigerian Society of Engineers</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="about__section about__section--mission">
                <div className="about__container">
                    <div className="about__mission-grid">
                        <div className="about__mission-card">
                            <div className="about__mission-icon">🎯</div>
                            <h3>Our Mission</h3>
                            <p>
                                To provide high-quality engineering education that produces competent, innovative,
                                and ethical engineers capable of addressing Nigeria's technological and infrastructural challenges.
                            </p>
                        </div>
                        <div className="about__mission-card">
                            <div className="about__mission-icon">👁️</div>
                            <h3>Our Vision</h3>
                            <p>
                                To become a center of excellence in engineering education, research, and innovation
                                in Nigeria and Africa, recognized globally for producing industry-ready engineers.
                            </p>
                        </div>
                        <div className="about__mission-card">
                            <div className="about__mission-icon">⭐</div>
                            <h3>Core Values</h3>
                            <ul>
                                <li>Academic Excellence</li>
                                <li>Innovation & Creativity</li>
                                <li>Integrity & Ethics</li>
                                <li>Industry Collaboration</li>
                                <li>Community Service</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose ABSU Engineering with Images */}
            <section className="about__section about__section--why">
                <div className="about__container">
                    <h2 className="about__section-title about__section-title--centered">
                        Why Choose ABSU Engineering?
                    </h2>
                    <div className="about__why-grid">
                        <div className="about__why-item">
                            <div className="about__why-image">
                                <img
                                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80"
                                    alt="Accredited Programs"
                                    className="about__why-img"
                                />
                            </div>
                            <h4>Accredited Programs</h4>
                            <p>All programs are fully recognized by NUC and relevant professional bodies.</p>
                        </div>
                        <div className="about__why-item">
                            <div className="about__why-image">
                                <img
                                    src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80"
                                    alt="Qualified Faculty"
                                    className="about__why-img"
                                />
                            </div>
                            <h4>Qualified Faculty</h4>
                            <p>Experienced lecturers dedicated to student success and research.</p>
                        </div>
                        <div className="about__why-item">
                            <div className="about__why-image">
                                <img
                                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80"
                                    alt="Modern Laboratories"
                                    className="about__why-img"
                                />
                            </div>
                            <h4>Modern Laboratories</h4>
                            <p>State-of-the-art facilities for practical training and research.</p>
                        </div>
                        <div className="about__why-item">
                            <div className="about__why-image">
                                <img
                                    src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80"
                                    alt="Industry Links"
                                    className="about__why-img"
                                />
                            </div>
                            <h4>Industry Links</h4>
                            <p>Strong connections with industries for SIWES and job placements.</p>
                        </div>
                        <div className="about__why-item">
                            <div className="about__why-image">
                                <img
                                    src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80"
                                    alt="Conducive Environment"
                                    className="about__why-img"
                                />
                            </div>
                            <h4>Conducive Environment</h4>
                            <p>Peaceful campus located in the scenic Uturu hills.</p>
                        </div>
                        <div className="about__why-item">
                            <div className="about__why-image">
                                <img
                                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80"
                                    alt="Career Opportunities"
                                    className="about__why-img"
                                />
                            </div>
                            <h4>Career Opportunities</h4>
                            <p>Graduates are sought after in various engineering sectors.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="about__section about__section--cta">
                <div className="about__container">
                    <div className="about__cta-content">
                        <h2>Join the Faculty of Engineering</h2>
                        <p>
                            Take the first step toward a rewarding engineering career.
                            Explore our programs or contact us for admission information.
                        </p>
                        <div className="about__cta-buttons">
                            <a href="/departments" className="about__btn about__btn--primary">
                                Explore Programs
                            </a>
                            <a href="/contact" className="about__btn about__btn--secondary">
                                Contact Us
                            </a>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
}

export default AboutPage;