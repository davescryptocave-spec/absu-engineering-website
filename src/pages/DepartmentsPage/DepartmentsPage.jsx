// pages/DepartmentsPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import './DepartmentsPage.css';

function DepartmentsPage() {
    const [selectedDepartment, setSelectedDepartment] = useState(null);
    const [filterType, setFilterType] = useState('all');

    // Department data based on ABSU Engineering Faculty structure [citation:1][citation:2][citation:9]
    const departments = [
        {
            id: 1,
            name: "Civil Engineering",
            code: "civil",
            shortName: "CIVIL",
            description: "Civil Engineering at ABSU focuses on the design, construction, and maintenance of infrastructure including roads, bridges, buildings, dams, and water supply systems. The program emphasizes structural analysis, geotechnical engineering, transportation engineering, and construction management.",
            fullDescription: "The Civil Engineering Department at Abia State University is committed to producing graduates who can plan, design, construct, and maintain the physical infrastructure essential for modern society. Students gain expertise in structural engineering, geotechnical engineering, water resources engineering, transportation engineering, and construction project management. The program combines theoretical knowledge with practical laboratory work and field experiences.",
            image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
            duration: "5 Years",
            degree: "B.Eng. Civil Engineering",
            accreditationStatus: "Full Accreditation",
            accreditationYear: "2023",
            cutOffMark: 180,
            hod: "Prof. Okafor",
            staffCount: 15,
            laboratories: [
                "Structural Engineering Lab",
                "Geotechnical Engineering Lab",
                "Hydraulics Lab",
                "Transportation Lab",
                "Materials Testing Lab"
            ],
            careerOpportunities: [
                "Structural Engineer",
                "Construction Project Manager",
                "Geotechnical Engineer",
                "Water Resources Engineer",
                "Transportation Engineer",
                "Environmental Engineer",
                "Site Supervisor"
            ],
            programHighlights: [
                "Hands-on structural design projects",
                "Industry internship opportunities",
                "Modern materials testing equipment",
                "CAD and structural analysis software training"
            ]
        },
        {
            id: 2,
            name: "Electrical/Electronic Engineering",
            code: "electrical",
            shortName: "EEE",
            description: "The Electrical/Electronic Engineering program covers power systems, electronics, telecommunications, control systems, and renewable energy technologies. Students develop expertise in circuit design, power generation and distribution, and electronic device development [citation:2].",
            fullDescription: "The Electrical/Electronic Engineering Department provides comprehensive training in the principles and applications of electricity, electronics, and electromagnetism. The curriculum covers power generation, transmission, and distribution; electronic circuit design; telecommunications systems; control engineering; and renewable energy technologies. Students engage in extensive laboratory work and project-based learning.",
            image: "https://images.unsplash.com/photo-1581092335871-4d5e2e7e5d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
            duration: "5 Years",
            degree: "B.Eng. Electrical/Electronic Engineering",
            accreditationStatus: "Full Accreditation",
            accreditationYear: "2023",
            cutOffMark: 140,
            hod: "Prof. Nwosu",
            staffCount: 18,
            laboratories: [
                "Power Systems Lab",
                "Electronics Lab",
                "Telecommunications Lab",
                "Control Systems Lab",
                "Microprocessor Lab"
            ],
            careerOpportunities: [
                "Power Systems Engineer",
                "Electronics Design Engineer",
                "Telecommunications Engineer",
                "Control Systems Engineer",
                "Renewable Energy Specialist",
                "Instrumentation Engineer"
            ],
            programHighlights: [
                "Modern power systems simulation software",
                "Renewable energy research projects",
                "Industry partnership opportunities",
                "Hands-on circuit design and fabrication"
            ]
        },
        {
            id: 3,
            name: "Mechanical Engineering",
            code: "mechanical",
            shortName: "MECH",
            description: "Mechanical Engineering at ABSU covers thermodynamics, fluid mechanics, manufacturing processes, machine design, robotics, and automation. Students learn to design, analyze, and manufacture mechanical systems and components [citation:2][citation:6].",
            fullDescription: "The Mechanical Engineering Department trains students in the design, analysis, manufacturing, and maintenance of mechanical systems. The curriculum includes thermodynamics, fluid mechanics, heat transfer, solid mechanics, machine design, manufacturing processes, robotics, and automation. The program emphasizes both theoretical foundations and practical applications through laboratory work and design projects.",
            image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
            duration: "5 Years",
            degree: "B.Eng. Mechanical Engineering",
            accreditationStatus: "Full Accreditation",
            accreditationYear: "2023",
            cutOffMark: 140,
            hod: "Prof. Eze",
            staffCount: 16,
            laboratories: [
                "Thermodynamics Lab",
                "Fluid Mechanics Lab",
                "Machine Shop",
                "Materials Testing Lab",
                "CAD/CAM Lab"
            ],
            careerOpportunities: [
                "Mechanical Design Engineer",
                "Manufacturing Engineer",
                "Automotive Engineer",
                "HVAC Engineer",
                "Robotics Engineer",
                "Maintenance Engineer"
            ],
            programHighlights: [
                "Well-equipped machine shop",
                "CAD/CAM software training",
                "Industry-sponsored design projects",
                "Internship opportunities in manufacturing"
            ]
        },
        {
            id: 4,
            name: "Computer Engineering",
            code: "computer",
            shortName: "CPE",
            description: "Computer Engineering integrates computer science and electrical engineering to develop computer hardware, embedded systems, and software-hardware interfaces. The program covers microprocessor design, computer architecture, and digital systems [citation:1][citation:2][citation:6].",
            fullDescription: "The Computer Engineering Department bridges the gap between electrical engineering and computer science. Students learn to design and develop computer hardware, embedded systems, microprocessors, digital circuits, and software-hardware integration. The curriculum includes computer architecture, digital logic design, microcontrollers, operating systems, and computer networks.",
            image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
            duration: "5 Years",
            degree: "B.Eng. Computer Engineering",
            accreditationStatus: "Full Accreditation",
            accreditationYear: "2023",
            cutOffMark: 180,
            hod: "Dr. Okoro",
            staffCount: 14,
            laboratories: [
                "Microprocessor Lab",
                "Digital Systems Lab",
                "Embedded Systems Lab",
                "Computer Networks Lab",
                "Hardware Design Lab"
            ],
            careerOpportunities: [
                "Hardware Design Engineer",
                "Embedded Systems Engineer",
                "Firmware Engineer",
                "Network Engineer",
                "Systems Architect",
                "IoT Developer"
            ],
            programHighlights: [
                "Modern microprocessor development kits",
                "Hands-on embedded systems projects",
                "IoT and robotics training",
                "Industry-standard design tools"
            ]
        },
        {
            id: 5,
            name: "Information & Communication Technology",
            code: "ict",
            shortName: "ICT",
            description: "ICT Engineering focuses on network infrastructure, data management, cybersecurity, software development, and digital solutions. The program prepares students for the growing demand in the IT sector [citation:1][citation:2].",
            fullDescription: "The Information and Communication Technology (ICT) program combines technical computing skills with business and communication principles. Students gain expertise in networking, database management, cybersecurity, web technologies, software development, and IT project management. The curriculum is designed to meet the growing demand for ICT professionals in various industries.",
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
            duration: "4 Years",
            degree: "B.Sc. Information & Communication Technology",
            accreditationStatus: "Full Accreditation",
            accreditationYear: "2023",
            cutOffMark: 140,
            hod: "Prof. Anya",
            staffCount: 12,
            laboratories: [
                "Networking Lab",
                "Software Development Lab",
                "Cybersecurity Lab",
                "Database Lab",
                "Web Technologies Lab"
            ],
            careerOpportunities: [
                "Network Administrator",
                "Database Administrator",
                "Cybersecurity Analyst",
                "Software Developer",
                "IT Consultant",
                "Systems Analyst"
            ],
            programHighlights: [
                "Cisco networking equipment",
                "Industry-standard software tools",
                "Certification preparation opportunities",
                "Project-based learning approach"
            ]
        },
        {
            id: 6,
            name: "Surveying & Geo-Informatics",
            code: "surveying",
            shortName: "SURV",
            description: "Surveying and Geo-Informatics covers land surveying, mapping, geographic information systems (GIS), remote sensing, and geospatial analysis. Students learn modern surveying techniques and spatial data management [citation:1][citation:10].",
            fullDescription: "The Surveying and Geo-Informatics program trains students in the science and technology of measuring and mapping the earth's surface. The curriculum covers land surveying, geodetic surveying, photogrammetry, remote sensing, geographic information systems (GIS), and cartography. Students gain proficiency in modern surveying equipment and geospatial software.",
            image: "https://images.unsplash.com/photo-1581092160562-40aa08e7882a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
            duration: "5 Years",
            degree: "B.Eng. Surveying & Geo-Informatics",
            accreditationStatus: "Interim Accreditation",
            accreditationYear: "2023",
            cutOffMark: 140,
            hod: "Dr. Okafor",
            staffCount: 10,
            laboratories: [
                "GIS Lab",
                "Remote Sensing Lab",
                "Photogrammetry Lab",
                "Cartography Lab",
                "Surveying Equipment Store"
            ],
            careerOpportunities: [
                "Land Surveyor",
                "GIS Specialist",
                "Remote Sensing Analyst",
                "Cartographer",
                "Geospatial Consultant",
                "Urban Planner"
            ],
            programHighlights: [
                "Modern total stations and GPS equipment",
                "GIS software training (ArcGIS, QGIS)",
                "Field surveying exercises",
                "Mapping and spatial analysis projects"
            ]
        },
        {
            id: 7,
            name: "Chemical Engineering",
            code: "chemical",
            shortName: "CHE",
            description: "Chemical Engineering applies chemistry, physics, mathematics, and economics to transform raw materials into valuable products. The program covers process design, reaction engineering, and plant operations.",
            fullDescription: "The Chemical Engineering Department focuses on the design, operation, and optimization of chemical processes. Students learn to transform raw materials into valuable products through chemical, physical, and biological processes. The curriculum covers thermodynamics, transport phenomena, reaction engineering, separation processes, process design, and plant safety.",
            image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
            duration: "5 Years",
            degree: "B.Eng. Chemical Engineering",
            accreditationStatus: "Full Accreditation",
            accreditationYear: "2023",
            cutOffMark: 140,
            hod: "Prof. Anyanwu",
            staffCount: 11,
            laboratories: [
                "Process Engineering Lab",
                "Thermodynamics Lab",
                "Reaction Engineering Lab",
                "Separation Processes Lab",
                "Instrumentation Lab"
            ],
            careerOpportunities: [
                "Process Engineer",
                "Chemical Plant Engineer",
                "Petroleum Engineer",
                "Environmental Engineer",
                "Quality Control Engineer",
                "Production Manager"
            ],
            programHighlights: [
                "Process simulation software training",
                "Hands-on laboratory experiments",
                "Industry plant visits",
                "Safety and environmental training"
            ]
        }
    ];

    // Filter departments by accreditation
    const filteredDepartments = departments.filter(dept => {
        if (filterType === 'all') return true;
        if (filterType === 'full') return dept.accreditationStatus === 'Full Accreditation';
        if (filterType === 'interim') return dept.accreditationStatus === 'Interim Accreditation';
        return true;
    });

    // Close modal when clicking outside
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') {
                setSelectedDepartment(null);
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, []);

    return (
        <div className="departments-page">
            <Navbar />

            {/* Hero Section */}
            <section className="departments__hero">
                <div className="departments__hero-overlay">
                    <div className="departments__container">
                        <div className="departments__hero-content">
                            <h1 className="departments__hero-title">Our Departments</h1>
                            <p className="departments__hero-subtitle">
                                Explore the diverse engineering programs at ABSU Faculty of Engineering
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="departments__stats-bar">
                <div className="departments__container">
                    <div className="departments__stats-grid">
                        <div className="departments__stat">
                            <span className="departments__stat-number">7</span>
                            <span className="departments__stat-label">Engineering Departments</span>
                        </div>
                        <div className="departments__stat">
                            <span className="departments__stat-number">100%</span>
                            <span className="departments__stat-label">NUC Accreditation [citation:3][citation:6]</span>
                        </div>
                        <div className="departments__stat">
                            <span className="departments__stat-number">5+</span>
                            <span className="departments__stat-label">Years Program Duration</span>
                        </div>
                        <div className="departments__stat">
                            <span className="departments__stat-number">B.Eng</span>
                            <span className="departments__stat-label">Degree Awarded</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Filter Section */}
            <section className="departments__filter">
                <div className="departments__container">
                    <div className="departments__filter-buttons">
                        <button
                            className={`departments__filter-btn ${filterType === 'all' ? 'departments__filter-btn--active' : ''}`}
                            onClick={() => setFilterType('all')}
                        >
                            All Departments
                        </button>
                        <button
                            className={`departments__filter-btn ${filterType === 'full' ? 'departments__filter-btn--active' : ''}`}
                            onClick={() => setFilterType('full')}
                        >
                            Full Accreditation
                        </button>
                        <button
                            className={`departments__filter-btn ${filterType === 'interim' ? 'departments__filter-btn--active' : ''}`}
                            onClick={() => setFilterType('interim')}
                        >
                            Interim Accreditation
                        </button>
                    </div>
                </div>
            </section>

            {/* Departments Grid */}
            <section className="departments__grid-section">
                <div className="departments__container">
                    <div className="departments__grid">
                        {filteredDepartments.map((dept) => (
                            <div key={dept.id} className="departments__card">
                                <div className="departments__card-image">
                                    <img src={dept.image} alt={dept.name} />
                                    <span className={`departments__accreditation-badge departments__accreditation-badge--${dept.accreditationStatus === 'Full Accreditation' ? 'full' : 'interim'}`}>
                                        {dept.accreditationStatus}
                                    </span>
                                </div>
                                <div className="departments__card-content">
                                    <h3 className="departments__card-title">{dept.name}</h3>
                                    <p className="departments__card-description">{dept.description}</p>
                                    <div className="departments__card-details">
                                        <div className="departments__detail">
                                            <span className="departments__detail-label">Degree:</span>
                                            <span className="departments__detail-value">{dept.degree}</span>
                                        </div>
                                        <div className="departments__detail">
                                            <span className="departments__detail-label">Duration:</span>
                                            <span className="departments__detail-value">{dept.duration}</span>
                                        </div>
                                        <div className="departments__detail">
                                            <span className="departments__detail-label">UTME Cut-off:</span>
                                            <span className="departments__detail-value">{dept.cutOffMark}</span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setSelectedDepartment(dept)}
                                        className="departments__card-btn"
                                    >
                                        Explore Department
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Accreditation Note */}
            <section className="departments__accreditation-note">
                <div className="departments__container">
                    <div className="departments__note-content">
                        <div className="departments__note-icon">🏆</div>
                        <div className="departments__note-text">
                            <h3>100% NUC Accreditation Achieved</h3>
                            <p>In the October/November 2023 NUC accreditation exercise, ABSU achieved a perfect score of 100% across all presented programmes, including Computer Engineering, Electrical and Electronics Engineering, and Mechanical Engineering [citation:3][citation:6].</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Engineering Section */}
            <section className="departments__why">
                <div className="departments__container">
                    <div className="departments__section-header">
                        <h2 className="departments__section-title">Why Study Engineering at ABSU?</h2>
                        <p className="departments__section-subtitle">World-class facilities, expert faculty, and industry connections</p>
                    </div>
                    <div className="departments__why-grid">
                        <div className="departments__why-card">
                            <div className="departments__why-icon"></div>
                            <h4>Modern Laboratories</h4>
                            <p>State-of-the-art equipment procured through TETFund intervention including shear centre machines, sieve shakers, and digital trainer systems [citation:4][citation:7]</p>
                        </div>
                        <div className="departments__why-card">
                            <div className="departments__why-icon"></div>
                            <h4>Expert Faculty</h4>
                            <p>Experienced professors and industry professionals dedicated to student success and research excellence</p>
                        </div>
                        <div className="departments__why-card">
                            <div className="departments__why-icon"></div>
                            <h4>Research Opportunities</h4>
                            <p>Access to national research funding and TETFund interventions for cutting-edge research projects [citation:4]</p>
                        </div>
                        <div className="departments__why-card">
                            <div className="departments__why-icon"></div>
                            <h4>Industry Connections</h4>
                            <p>Strong partnerships with industries for SIWES internships and graduate job placements</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="departments__cta">
                <div className="departments__container">
                    <div className="departments__cta-content">
                        <h2>Ready to Begin Your Engineering Journey?</h2>
                        <p>Join ABSU Faculty of Engineering and become part of a legacy of excellence</p>
                        <div className="departments__cta-buttons">
                            <Link to="/admissions" className="departments__btn departments__btn--primary">Apply Now</Link>
                            <Link to="/contact" className="departments__btn departments__btn--secondary">Contact Us</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Department Modal */}
            {selectedDepartment && (
                <div className="departments__modal" onClick={() => setSelectedDepartment(null)}>
                    <div className="departments__modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="departments__modal-close" onClick={() => setSelectedDepartment(null)}>×</button>
                        <div className="departments__modal-image">
                            <img src={selectedDepartment.image} alt={selectedDepartment.name} />
                        </div>
                        <div className="departments__modal-body">
                            <h2 className="departments__modal-title">{selectedDepartment.name}</h2>
                            <div className="departments__modal-meta">
                                <span className={`departments__modal-badge departments__modal-badge--${selectedDepartment.accreditationStatus === 'Full Accreditation' ? 'full' : 'interim'}`}>
                                    {selectedDepartment.accreditationStatus} ({selectedDepartment.accreditationYear})
                                </span>
                                <span className="departments__modal-badge departments__modal-badge--cutoff">
                                    Cut-off: {selectedDepartment.cutOffMark}
                                </span>
                            </div>

                            <div className="departments__modal-section">
                                <h3>Program Overview</h3>
                                <p>{selectedDepartment.fullDescription}</p>
                            </div>

                            <div className="departments__modal-grid">
                                <div className="departments__modal-section">
                                    <h3>Program Details</h3>
                                    <ul className="departments__modal-list">
                                        <li><strong>Degree Awarded:</strong> {selectedDepartment.degree}</li>
                                        <li><strong>Program Duration:</strong> {selectedDepartment.duration}</li>
                                        <li><strong>Head of Department:</strong> {selectedDepartment.hod}</li>
                                        <li><strong>Faculty Strength:</strong> {selectedDepartment.staffCount}+ Academic Staff</li>
                                    </ul>
                                </div>

                                <div className="departments__modal-section">
                                    <h3>Career Opportunities</h3>
                                    <ul className="departments__modal-list">
                                        {selectedDepartment.careerOpportunities.map((career, idx) => (
                                            <li key={idx}>{career}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="departments__modal-section">
                                <h3>Laboratories & Facilities</h3>
                                <div className="departments__modal-labs">
                                    {selectedDepartment.laboratories.map((lab, idx) => (
                                        <span key={idx} className="departments__modal-lab">{lab}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="departments__modal-section">
                                <h3>Program Highlights</h3>
                                <ul className="departments__modal-list departments__modal-list--check">
                                    {selectedDepartment.programHighlights.map((highlight, idx) => (
                                        <li key={idx}>{highlight}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="departments__modal-actions">
                                <Link to={`/admissions`} className="departments__modal-btn departments__modal-btn--primary">
                                    Apply to {selectedDepartment.shortName}
                                </Link>
                                <Link to={`/contact`} className="departments__modal-btn departments__modal-btn--secondary">
                                    Contact Department
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
}

export default DepartmentsPage;