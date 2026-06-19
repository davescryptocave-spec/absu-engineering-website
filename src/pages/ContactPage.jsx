// pages/ContactPage.jsx
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './ContactPage.css';

function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [formStatus, setFormStatus] = useState({
        submitted: false,
        success: false,
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setFormStatus({
                submitted: true,
                success: true,
                message: 'Thank you for your message. We will get back to you soon!'
            });
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            });
            setIsSubmitting(false);

            // Reset form status after 5 seconds
            setTimeout(() => {
                setFormStatus({
                    submitted: false,
                    success: false,
                    message: ''
                });
            }, 5000);
        }, 1500);
    };

    const departments = [
        {
            name: "Civil Engineering",
            hod: "Prof. Okafor",
            email: "civil.engineering@absu.edu.ng",
            phone: "+234 803 123 4567"
        },
        {
            name: "Electrical/Electronic Engineering",
            hod: "Prof. Nwosu",
            email: "electrical@absu.edu.ng",
            phone: "+234 803 123 4568"
        },
        {
            name: "Mechanical Engineering",
            hod: "Prof. Eze",
            email: "mechanical@absu.edu.ng",
            phone: "+234 803 123 4569"
        },
        {
            name: "Computer Engineering",
            hod: "Dr. Okoro",
            email: "computer@absu.edu.ng",
            phone: "+234 803 123 4570"
        },
        {
            name: "Information & Communication Technology",
            hod: "Prof. Anya",
            email: "ict@absu.edu.ng",
            phone: "+234 803 123 4571"
        },
        {
            name: "Surveying & Geo-Informatics",
            hod: "Dr. Okafor",
            email: "surveying@absu.edu.ng",
            phone: "+234 803 123 4572"
        }
    ];

    const staffList = [
        {
            name: "Prof. Okafor",
            title: "Dean, Faculty of Engineering",
            email: "dean.engineering@absu.edu.ng",
            phone: "+234 803 123 4501",
            office: "Dean's Office, Engineering Complex"
        },
        {
            name: "Dr. Mrs. Nwachukwu",
            title: "Sub-Dean, Faculty of Engineering",
            email: "subdean.engineering@absu.edu.ng",
            phone: "+234 803 123 4502",
            office: "Sub-Dean's Office"
        },
        {
            name: "Mr. Okonkwo",
            title: "Faculty Administrative Officer",
            email: "faoffice@absu.edu.ng",
            phone: "+234 803 123 4503",
            office: "Administrative Block"
        },
        {
            name: "Mrs. Eze",
            title: "Academic Secretary",
            email: "academic.secretary@absu.edu.ng",
            phone: "+234 803 123 4504",
            office: "Academic Office"
        },
        {
            name: "Mr. Nnamdi",
            title: "Examinations Officer",
            email: "exams.engineering@absu.edu.ng",
            phone: "+234 803 123 4505",
            office: "Examinations Unit"
        },
        {
            name: "Mrs. Okafor",
            title: "Student Affairs Officer",
            email: "studentaffairs@absu.edu.ng",
            phone: "+234 803 123 4506",
            office: "Student Affairs Unit"
        }
    ];

    return (
        <div className="contact-page">
            <Navbar />

            {/* Hero Section */}
            <section className="contact__hero">
                <div className="contact__hero-overlay">
                        <div className="contact__hero-content">
                            <h1 className="contact__hero-title">Contact Us</h1>
                            <p className="contact__hero-subtitle">
                                Get in touch with the Faculty of Engineering, Abia State University
                            </p>
                    </div>
                </div>
            </section>

            {/* Quick Contact Info */}
            <section className="contact__section contact__section--quick">
                <div className="contact__container">
                    <div className="contact__quick-grid">
                        <div className="contact__quick-card">
                            <div className="contact__quick-icon"></div>
                            <h3>Visit Us</h3>
                            <p>Faculty of Engineering</p>
                            <p>Abia State University</p>
                            <p>Uturu, Abia State</p>
                            <p>Nigeria</p>
                        </div>
                        <div className="contact__quick-card">
                            <div className="contact__quick-icon"></div>
                            <h3>Call Us</h3>
                            <p>Dean's Office: +234 803 123 4501</p>
                            <p>Admin Office: +234 803 123 4503</p>
                            <p>Student Affairs: +234 803 123 4506</p>
                            <p>Mon - Fri: 8:00 AM - 5:00 PM</p>
                        </div>
                        <div className="contact__quick-card">
                            <div className="contact__quick-icon"></div>
                            <h3>Email Us</h3>
                            <p>General: info.engineering@absu.edu.ng</p>
                            <p>Admissions: admissions@absu.edu.ng</p>
                            <p>Support: support@absu.edu.ng</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map and Contact Form Section */}
            <section className="contact__section contact__section--form">
                <div className="contact__container">
                    <div className="contact__form-grid">
                        {/* Google Maps */}
                        <div className="contact__map">
                            <h2 className="contact__section-title">Our Location</h2>
                            <div className="contact__map-container">
                                <iframe
                                    title="ABSU Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.256441234568!2d7.456789!3d6.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1042b5e5c5c5c5c5%3A0x5c5c5c5c5c5c5c5c!2sAbia%20State%20University!5e0!3m2!1sen!2sng!4v1234567890123!5m2!1sen!2sng"
                                    width="100%"
                                    height="400"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                            <div className="contact__map-info">
                                <p><strong>Directions:</strong> The Faculty of Engineering is located within the main campus of Abia State University, Uturu. From the main gate, follow the road past the administration building, and take the second left. The Engineering Complex is the large modern building on your right.</p>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="contact__form-container">
                            <h2 className="contact__section-title">Send Us a Message</h2>
                            {formStatus.submitted && (
                                <div className={`contact__alert contact__alert--${formStatus.success ? 'success' : 'error'}`}>
                                    {formStatus.message}
                                </div>
                            )}
                            <form onSubmit={handleSubmit} className="contact__form">
                                <div className="contact__form-group">
                                    <label htmlFor="name" className="contact__label">Full Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="contact__input"
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                <div className="contact__form-row">
                                    <div className="contact__form-group">
                                        <label htmlFor="email" className="contact__label">Email Address *</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="contact__input"
                                            placeholder="you@example.com"
                                        />
                                    </div>
                                    <div className="contact__form-group">
                                        <label htmlFor="phone" className="contact__label">Phone Number</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="contact__input"
                                            placeholder="+234 XXX XXX XXXX"
                                        />
                                    </div>
                                </div>
                                <div className="contact__form-group">
                                    <label htmlFor="subject" className="contact__label">Subject *</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="contact__input"
                                        placeholder="What is this regarding?"
                                    />
                                </div>
                                <div className="contact__form-group">
                                    <label htmlFor="message" className="contact__label">Message *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="6"
                                        className="contact__textarea"
                                        placeholder="Please provide details about your inquiry..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="contact__submit-btn"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Department Contacts */}
            <section className="contact__section contact__section--departments">
                <div className="contact__container">
                    <div className="contact__section-header">
                        <h2 className="contact__section-title contact__section-title--centered">
                            Departmental Contacts
                        </h2>
                        <p className="contact__section-subtitle">
                            Reach out directly to our academic departments
                        </p>
                    </div>
                    <div className="contact__dept-grid">
                        {departments.map((dept, index) => (
                            <div key={index} className="contact__dept-card">
                                <h3 className="contact__dept-name">{dept.name}</h3>
                                <div className="contact__dept-details">
                                    <p><strong>Head of Department:</strong> {dept.hod}</p>
                                    <p><strong>Email:</strong> <a href={`mailto:${dept.email}`} className="contact__dept-link">{dept.email}</a></p>
                                    <p><strong>Phone:</strong> <a href={`tel:${dept.phone}`} className="contact__dept-link">{dept.phone}</a></p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Staff Directory */}
            <section className="contact__section contact__section--staff">
                <div className="contact__container">
                    <div className="contact__section-header">
                        <h2 className="contact__section-title contact__section-title--centered">
                            Key Administrative Staff
                        </h2>
                        <p className="contact__section-subtitle">
                            Connect with our faculty administration
                        </p>
                    </div>
                    <div className="contact__staff-grid">
                        {staffList.map((staff, index) => (
                            <div key={index} className="contact__staff-card">
                                <h3 className="contact__staff-name">{staff.name}</h3>
                                <p className="contact__staff-title">{staff.title}</p>
                                <div className="contact__staff-details">
                                    <p><strong>Email:</strong> <a href={`mailto:${staff.email}`} className="contact__staff-link">{staff.email}</a></p>
                                    <p><strong>Phone:</strong> <a href={`tel:${staff.phone}`} className="contact__staff-link">{staff.phone}</a></p>
                                    <p><strong>Office:</strong> {staff.office}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="contact__section contact__section--faq">
                <div className="contact__container">
                    <div className="contact__section-header">
                        <h2 className="contact__section-title contact__section-title--centered">
                            Frequently Asked Questions
                        </h2>
                        <p className="contact__section-subtitle">
                            Find quick answers to common questions
                        </p>
                    </div>
                    <div className="contact__faq-grid">
                        <div className="contact__faq-item">
                            <h3 className="contact__faq-question">How can I apply for admission?</h3>
                            <p className="contact__faq-answer">Admissions are through JAMB UTME and Direct Entry. Visit the university portal at portal.abiastate.edu.ng for application details and deadlines.</p>
                        </div>
                        <div className="contact__faq-item">
                            <h3 className="contact__faq-question">What are the department cut-off marks?</h3>
                            <p className="contact__faq-answer">Cut-off marks vary by department and academic year. Please contact the Admissions Office or check the university website for current requirements.</p>
                        </div>
                        <div className="contact__faq-item">
                            <h3 className="contact__faq-question">When is the academic session?</h3>
                            <p className="contact__faq-answer">The academic session typically runs from September to July, with two semesters. Exact dates are announced by the university calendar.</p>
                        </div>
                        <div className="contact__faq-item">
                            <h3 className="contact__faq-question">Are there scholarship opportunities?</h3>
                            <p className="contact__faq-answer">Yes, various scholarships are available including university scholarships, government scholarships, and industry-sponsored programs. Visit the Student Affairs office for more information.</p>
                        </div>
                        <div className="contact__faq-item">
                            <h3 className="contact__faq-question">How can I arrange a campus visit?</h3>
                            <p className="contact__faq-answer">Contact the Dean's office to schedule a campus tour. We welcome prospective students and parents during weekdays between 9 AM and 4 PM.</p>
                        </div>
                        <div className="contact__faq-item">
                            <h3 className="contact__faq-question">What documents do I need for clearance?</h3>
                            <p className="contact__faq-answer">Required documents include your JAMB admission letter, O'Level results, birth certificate, and passport photographs. Contact the Academic Office for a complete checklist.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="contact__section contact__section--cta">
                <div className="contact__container">
                    <div className="contact__cta-content">
                        <h2>Visit Our Campus</h2>
                        <p>
                            Schedule a campus tour or attend our open house events to experience
                            ABSU Engineering firsthand.
                        </p>
                        <div className="contact__cta-buttons">
                            <a href="mailto:info.engineering@absu.edu.ng" className="contact__btn contact__btn--primary">
                                Email Us
                            </a>
                            <a href="tel:+2348031234501" className="contact__btn contact__btn--secondary">
                                Call Now
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default ContactPage;