import React from 'react';
import './CourseSection.css';

const CoursesSection = () => {
    // Course data array with image placeholders (Unsplash placeholder images)
    const courses = [
        {
            id: 1,
            title: "Mechatronics Engineering",
            placeholderImage: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=600&h=400&fit=crop",
            description: "integrate mechanical, electronic, computer, and control engineering principles to design intelligent systems.",
            extra: "Mechatronics Engineering is a multidisciplinary field combining precision mechanics, electronics, and real-time software to create smart products and automation solutions."
        },
        {
            id: 2,
            title: "Computer Engineering",
            placeholderImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
            description: "possess programming expertise, as well as knowledge of computer hardware, software, and advanced math concepts.",
            extra: "Computer Engineering combines electrical engineering and computer science to develop embedded systems, processors, and high-performance computing platforms."
        },
        {
            id: 3,
            title: "Mechanical Engineering",
            placeholderImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
            description: "principles like thermodynamics, fluid mechanics, materials science, and structural analysis.",
            extra: "Mechanical Engineering involves the analysis, design, manufacturing, and maintenance of mechanical systems — from energy conversion to advanced robotics."
        },
        {
            id: 4,
            title: "ICT Engineering",
            placeholderImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop",
            description: "gain knowledge and skills needed to effectively apply, use, and manage technology when solving problems specifically related to information and communication systems, networks, and digital transformation.",
            extra: "ICT Engineering focuses on telecommunications, data networks, IoT, and secure cloud infrastructures, preparing engineers for a connected world."
        },
        {
            id: 5,
            title: "Civil Engineering",
            placeholderImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop",
            description: "require technical proficiency, problem-solving, communication, project management, teamwork, adaptability, attention to detail, and continuous learning skills.",
            extra: "Civil Engineering encompasses the design, construction, and maintenance of infrastructure — bridges, roads, dams, water systems, and sustainable urban development."
        },
        {
            id: 6,
            title: "Electrical & Electronic Engineering",
            placeholderImage: "https://images.unsplash.com/photo-1581092160562-40aa08e7882a?w=600&h=400&fit=crop",
            description: "have a deep understanding of circuit theory and be proficient in designing electronic circuits. Electrical and Electronic Engineering deals with power systems, signal processing, and embedded electronics.",
            extra: "Electrical & Electronic Engineering covers generation, distribution, and control of electrical energy, plus analog/digital electronics, microcontrollers, and communication systems."
        }
    ];

    return (
        <div className="courses-section">
            <div className="section-header">
                <h1 className="main-title">Our Courses</h1>
                <div className="subhead">What We Offer</div>
            </div>

            <div className="courses-grid">
                {courses.map((course) => (
                    <div className="course-card" key={course.id}>
                        {/* Image placeholder at the top of each card */}
                        <div className="card-image">
                            <img
                                src={course.placeholderImage}
                                alt={`${course.title} placeholder`}
                                loading="lazy"
                            />
                        </div>
                        <div className="card-header">
                            <h2 className="course-title">{course.title}</h2>
                        </div>
                        <div className="card-content">
                            <p className="desc-text">
                                <span className="engineer-highlight">{course.title.split(' ')[0]} engineers</span> {course.description}
                            </p>
                            <p className="extra-detail">
                                <span className="inline-highlight">{course.title}</span> — {course.extra}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="section-footer">
                <span> Engineering the future — interdisciplinary excellence, hands-on innovation.</span>
            </div>
        </div>
    );
};

export default CoursesSection;