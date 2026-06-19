// pages/HomePage.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './HomePage.css';

function HomePage() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [counters, setCounters] = useState({
        departments: 0,
        years: 0,
        students: 0,
        faculty: 0,
        accredited: 0,
        employability: 0
    });

    const heroSlides = [
        {
            image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=800&q=80",
            title: "Welcome to ABSU Faculty of Engineering",
            subtitle: "Excellence in Engineering Education, Research, and Innovation"
        },
        {
            image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=800&q=80",
            title: "Expert Faculty Members",
            subtitle: "Learn from experienced professionals and researchers"
        },
        {
            image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=800&q=80",
            title: "State-of-the-Art Laboratories",
            subtitle: "Hands-on training with modern equipment and facilities"
        },
        {
            image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=800&q=80",
            title: "Expert Faculty Members",
            subtitle: "Learn from experienced professionals and researchers"
        }
    ];

    const statsData = [
        { id: 'departments', label: 'Engineering Departments', target: 6, suffix: '' },
        { id: 'years', label: 'Years of Excellence', target: 5, suffix: '+' },
        { id: 'students', label: 'Current Students', target: 500, suffix: '+' },
        { id: 'faculty', label: 'Expert Faculty', target: 50, suffix: '+' },
        { id: 'accredited', label: 'NUC Accredited', target: 100, suffix: '%' },
        { id: 'employability', label: 'Graduate Employability', target: 90, suffix: '%+' }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [heroSlides.length]);

    useEffect(() => {
        const animateNumbers = () => {
            statsData.forEach(stat => {
                let start = 0;
                const end = stat.target;
                const duration = 2000;
                const increment = end / (duration / 16);

                const updateCounter = () => {
                    start += increment;
                    if (start < end) {
                        setCounters(prev => ({
                            ...prev,
                            [stat.id]: Math.floor(start)
                        }));
                        requestAnimationFrame(updateCounter);
                    } else {
                        setCounters(prev => ({
                            ...prev,
                            [stat.id]: end
                        }));
                    }
                };
                updateCounter();
            });
        };

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateNumbers();
                        observer.disconnect();
                    }
                });
            },
            { threshold: 0.3 }
        );

        const statsSection = document.querySelector('.home__section--stats');
        if (statsSection) {
            observer.observe(statsSection);
        }

        return () => observer.disconnect();
    }, []);

    const departments = [
        {
            name: "Civil Engineering",
            code: "civil",
            description: "Structural design, construction management, water resources, and transportation engineering.",
            image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
            accreditation: "Pending"
        },
        {
            name: "Electrical/Electronic Engineering",
            code: "electrical",
            description: "Power systems, electronics, telecommunications, and control systems engineering.",
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
            accreditation: "Interim"
        },
        {
            name: "Mechanical Engineering",
            code: "mechanical",
            description: "Thermodynamics, manufacturing, machine design, robotics, and automation.",
            image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
            accreditation: "Interim"
        },
        {
            name: "Computer Engineering",
            code: "computer",
            description: "Hardware design, embedded systems, computer architecture, and software integration.",
            image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
            accreditation: "Interim"
        },
        {
            name: "Surveying & Geo-Informatics",
            code: "surveying",
            description: "Land surveying, mapping, GIS, remote sensing, and geospatial analysis.",
            image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
            accreditation: "Interim"
        },
        {
            name: "Information & Communication Technology",
            code: "ict",
            description: "ICT infrastructure, networking, data management, and digital solutions.",
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
            accreditation: "Full"
        }
    ];

    const news = [
        {
            title: "NUC Commends ABSU Engineering Programs",
            date: "March 15, 2024",
            description: "The National Universities Commission praises the faculty's commitment to quality education and infrastructure development.",
            category: "Accreditation"
        },
        {
            title: "Annual Engineering Conference 2024",
            date: "February 28, 2024",
            description: "Faculty hosts successful conference on sustainable engineering solutions for national development.",
            category: "Event"
        },
        {
            title: "ICT Department Receives Full Accreditation",
            date: "January 10, 2024",
            description: "Information & Communication Technology program achieves full NUC accreditation status.",
            category: "Achievement"
        },
        {
            title: "Student Wins National Engineering Competition",
            date: "December 5, 2023",
            description: "ABSU engineering student emerges winner at the National Engineering Innovation Challenge.",
            category: "Student Success"
        }
    ];

    return (
        <div className="homepage">
            <Navbar />

            {/* Hero Carousel Section */}
            <section className="home__hero">
                {heroSlides.map((slide, index) => (
                    <div
                        key={index}
                        className={`home__hero-slide ${index === currentSlide ? 'home__hero-slide--active' : ''}`}
                        style={{ backgroundImage: `linear-gradient(rgba(0, 51, 102, 0.75), rgba(0, 51, 102, 0.85)), url(${slide.image})` }}
                    >
                        <div className="home__hero-content">
                            <h1 className="home__hero-title">{slide.title}</h1>
                            <p className="home__hero-subtitle">{slide.subtitle}</p>
                            <div className="home__hero-buttons">
                                <Link to="/departments" className="home__btn home__btn--primary">Explore Programs</Link>
                                <Link to="/contact" className="home__btn home__btn--secondary">Contact Us</Link>
                            </div>
                        </div>
                    </div>
                ))}
                <div className="home__hero-dots">
                    {heroSlides.map((_, index) => (
                        <button
                            key={index}
                            className={`home__hero-dot ${index === currentSlide ? 'home__hero-dot--active' : ''}`}
                            onClick={() => setCurrentSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </section>

            {/* Welcome Section */}
            <section className="home__section home__section--welcome">
                <div className="home__container">
                    <div className="home__welcome-grid">
                        <div className="home__welcome-content">
                            <h2 className="home__section-title">
                                Welcome to ABSU Engineering
                            </h2>
                            <p className="home__welcome-text">
                                The <strong>Faculty of Engineering at Abia State University (ABSU)</strong> is a center of academic
                                excellence dedicated to producing world-class engineers who will drive technological advancement
                                and economic development in Abia State, Nigeria, and the global community.
                            </p>
                            <p className="home__welcome-text">
                                Established to address the growing need for qualified engineers in Nigeria's industrial and
                                technological sectors, our faculty received formal approval and commenced admissions in the
                                <strong> 2016/2017 academic session</strong>.
                            </p>
                            <p className="home__welcome-text">
                                We offer <strong>six (6) accredited engineering programs</strong> leading to the award of a
                                <strong> Bachelor of Engineering (B.Eng.) degree</strong>. Our curriculum combines theoretical
                                foundations with practical applications, preparing students for successful engineering careers.
                            </p>
                            <div className="home__welcome-features">
                                <div className="home__feature-item">
                                    <span className="home__feature-icon"></span>
                                    <span>NUC Accredited Programs</span>
                                </div>
                                <div className="home__feature-item">
                                    <span className="home__feature-icon"></span>
                                    <span>Modern Laboratory Facilities</span>
                                </div>
                                <div className="home__feature-item">
                                    <span className="home__feature-icon"></span>
                                    <span>Experienced Faculty Members</span>
                                </div>
                                <div className="home__feature-item">
                                    <span className="home__feature-icon"></span>
                                    <span>Industry-Ready Curriculum</span>
                                </div>
                            </div>
                        </div>
                        <div className="home__welcome-image">
                            <img
                                src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=450&q=80"
                                alt="ABSU Faculty of Engineering Building"
                                className="home__university-img"
                            />
                            <div className="home__image-caption">
                                <p>Faculty of Engineering Complex, ABSU Uturu</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section with Counting Animation */}
            <section className="home__section home__section--stats">
                <div className="home__container">
                    <div className="home__stats-grid">
                        <div className="home__stat-card">
                            <div className="home__stat-number">
                                {counters.departments}{statsData.find(s => s.id === 'departments')?.suffix}
                            </div>
                            <div className="home__stat-label">Engineering Departments</div>
                        </div>
                        <div className="home__stat-card">
                            <div className="home__stat-number">
                                {counters.years}{statsData.find(s => s.id === 'years')?.suffix}
                            </div>
                            <div className="home__stat-label">Years of Excellence</div>
                        </div>
                        <div className="home__stat-card">
                            <div className="home__stat-number">
                                {counters.students}{statsData.find(s => s.id === 'students')?.suffix}
                            </div>
                            <div className="home__stat-label">Current Students</div>
                        </div>
                        <div className="home__stat-card">
                            <div className="home__stat-number">
                                {counters.faculty}{statsData.find(s => s.id === 'faculty')?.suffix}
                            </div>
                            <div className="home__stat-label">Expert Faculty</div>
                        </div>
                        <div className="home__stat-card">
                            <div className="home__stat-number">
                                {counters.accredited}{statsData.find(s => s.id === 'accredited')?.suffix}
                            </div>
                            <div className="home__stat-label">NUC Accredited</div>
                        </div>
                        <div className="home__stat-card">
                            <div className="home__stat-number">
                                {counters.employability}{statsData.find(s => s.id === 'employability')?.suffix}
                            </div>
                            <div className="home__stat-label">Graduate Employability</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Departments Section */}
            <section className="home__section home__section--departments">
                <div className="home__container">
                    <div className="home__section-header">
                        <h2 className="home__section-title home__section-title--centered">
                            Our Engineering Departments
                        </h2>
                        <p className="home__section-subtitle">
                            Explore our diverse range of accredited engineering programs designed to prepare you for a successful career
                        </p>
                    </div>
                    <div className="home__departments-grid">
                        {departments.map((dept, index) => (
                            <div key={index} className="home__department-card">
                                <div className="home__department-image">
                                    <img src={dept.image} alt={dept.name} className="home__dept-img" />
                                </div>
                                <div className="home__department-content">
                                    <h3 className="home__department-name">{dept.name}</h3>
                                    <p className="home__department-desc">{dept.description}</p>
                                    <div className="home__department-footer">
                                        <span className={`home__accreditation-badge home__accreditation-badge--${dept.accreditation.toLowerCase()}`}>
                                            {dept.accreditation} Accreditation
                                        </span>
                                        <Link to={`/departments/${dept.code}`} className="home__dept-link">
                                            Learn More
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="home__dept-note">
                        <p>* Chemical Engineering program is also available within the faculty structure</p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="home__section home__section--mission">
                <div className="home__container">
                    <div className="home__mission-grid">
                        <div className="home__mission-card">
                            <h3>Our Mission</h3>
                            <p>
                                To provide high-quality engineering education that produces competent, innovative,
                                and ethical engineers capable of addressing Nigeria's technological and infrastructural challenges.
                            </p>
                        </div>
                        <div className="home__mission-card">
                            <h3>Our Vision</h3>
                            <p>
                                To become a center of excellence in engineering education, research, and innovation
                                in Nigeria and Africa, recognized globally for producing industry-ready engineers.
                            </p>
                        </div>
                        <div className="home__mission-card">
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

            {/* Why Choose ABSU Section */}
            <section className="home__section home__section--why">
                <div className="home__container">
                    <div className="home__section-header">
                        <h2 className="home__section-title home__section-title--centered">
                            Why Choose ABSU Engineering?
                        </h2>
                        <p className="home__section-subtitle">
                            Discover what makes our faculty the preferred choice for engineering education
                        </p>
                    </div>
                    <div className="home__why-grid">
                        <div className="home__why-card">
                            <div className="home__why-image">
                                <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Accredited Programs" />
                            </div>
                            <div className="home__why-content">
                                <h4>Accredited Programs</h4>
                                <p>All programs are fully recognized by NUC and eligible for professional registration with COREN and NSE.</p>
                            </div>
                        </div>
                        <div className="home__why-card">
                            <div className="home__why-image">
                                <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Qualified Faculty" />
                            </div>
                            <div className="home__why-content">
                                <h4>Expert Faculty</h4>
                                <p>Learn from experienced professors and industry professionals dedicated to your success.</p>
                            </div>
                        </div>
                        <div className="home__why-card">
                            <div className="home__why-image">
                                <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Qualified Faculty" />
                            </div>
                            <div className="home__why-content">
                                <h4>Modern Laboratories</h4>
                                <p>State-of-the-art facilities for hands-on practical training and cutting-edge research.</p>
                             </div>
                        </div>
            
                        <div className="home__why-card">
                            <div className="home__why-image">
                                <img src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Industry Links" />
                            </div>
                            <div className="home__why-content">
                                <h4>Industry Connections</h4>
                                <p>Strong partnerships with industries for internships (SIWES) and graduate job placements.</p>
                            </div>
                        </div>
                        <div className="home__why-card">
                            <div className="home__why-image">
                                <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Campus Environment" />
                            </div>
                            <div className="home__why-content">
                                <h4>Conducive Environment</h4>
                                <p>Peaceful and secure campus located in the scenic Uturu hills, ideal for focused learning.</p>
                            </div>
                        </div>
                        <div className="home__why-card">
                            <div className="home__why-image">
                                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Career Success" />
                            </div>
                            <div className="home__why-content">
                                <h4>Career Opportunities</h4>
                                <p>Graduates are highly sought after in various engineering sectors nationwide.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* News & Events Section */}
            <section className="home__section home__section--news">
                <div className="home__container">
                    <div className="home__section-header">
                        <h2 className="home__section-title home__section-title--centered">
                            Latest News & Events
                        </h2>
                        <p className="home__section-subtitle">
                            Stay updated with the latest happenings at ABSU Faculty of Engineering
                        </p>
                    </div>
                    <div className="home__news-grid">
                        {news.map((item, index) => (
                            <div key={index} className="home__news-card">
                                <div className="home__news-category">{item.category}</div>
                                <h3 className="home__news-title">{item.title}</h3>
                                <div className="home__news-date">{item.date}</div>
                                <p className="home__news-description">{item.description}</p>
                                <Link to="/news" className="home__news-link">Read More</Link>
                            </div>
                        ))}
                    </div>
                    <div className="home__news-cta">
                        <Link to="/news" className="home__btn home__btn--outline">View All News</Link>
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="home__section home__section--cta">
                <div className="home__container">
                    <div className="home__cta-content">
                        <h2>Ready to Start Your Engineering Journey?</h2>
                        <p>
                            Join the Faculty of Engineering at Abia State University and take the first step toward
                            a rewarding engineering career. Explore our programs or contact our admission office today.
                        </p>
                        <div className="home__cta-buttons">
                            <Link to="/departments" className="home__btn home__btn--primary">View Programs</Link>
                            <Link to="/contact" className="home__btn home__btn--secondary">Contact Admissions</Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default HomePage;