// pages/AdmissionsPage.jsx
import React, { useState, } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './AdmissionsPage.css';

function AdmissionsPage() {
    const [activeTab, setActiveTab] = useState('how-to-apply');

    // Department cut-off marks based on ABSU standards [citation:9]
    const engineeringCutOffMarks = [
        { department: "Civil Engineering", utmeScore: 180, oLevelRequirements: "5 credits including English, Maths, Physics, Chemistry" },
        { department: "Electrical/Electronic Engineering", utmeScore: 140, oLevelRequirements: "5 credits including English, Maths, Physics, Chemistry" },
        { department: "Mechanical Engineering", utmeScore: 140, oLevelRequirements: "5 credits including English, Maths, Physics, Chemistry" },
        { department: "Computer Engineering", utmeScore: 180, oLevelRequirements: "5 credits including English, Maths, Physics, Chemistry" },
        { department: "Information & Communication Technology", utmeScore: 140, oLevelRequirements: "5 credits including English, Maths, Physics, Chemistry" },
        { department: "Surveying & Geo-Informatics", utmeScore: 140, oLevelRequirements: "5 credits including English, Maths, Physics, Geography" },
        { department: "Chemical Engineering", utmeScore: 140, oLevelRequirements: "5 credits including English, Maths, Physics, Chemistry" }
    ];

    const scholarships = [
        {
            name: "ABSU Merit Scholarship",
            eligibility: "Outstanding academic performance (CGPA 4.5 and above)",
            benefits: "Full tuition coverage",
            deadline: "Annual - January"
        },
        {
            name: "Federal Government Scholarship (BEA)",
            eligibility: "Nigerian citizens with strong academic record",
            benefits: "Full tuition + upkeep allowance",
            deadline: "December - January"
        },
        {
            name: "NNPC/TotalEnergies National Merit Scholarship",
            eligibility: "Engineering students with minimum 7.0 UTME score",
            benefits: "N200,000 per session",
            deadline: "March annually"
        },
        {
            name: "MTN Foundation Scholarship",
            eligibility: "200 level engineering students with minimum 3.5 CGPA",
            benefits: "N200,000 per session",
            deadline: "September annually"
        },
        {
            name: "AGIP/NAOC Scholarship",
            eligibility: "Engineering students from host communities",
            benefits: "Full tuition + stipend",
            deadline: "April annually"
        },
        {
            name: "Indigene Scholarship Scheme (Abia State)",
            eligibility: "Indigenes of Abia State studying engineering",
            benefits: "Partial tuition support",
            deadline: "Ongoing application"
        }
    ];

    const fees = [
        { item: "Tuition Fee", amount: "N50,000 - N70,000", note: "Per session, varies by department" },
        { item: "Acceptance Fee", amount: "N30,000", note: "One-time payment" },
        { item: "Registration Fee", amount: "N10,000", note: "Per session" },
        { item: "Laboratory/Studio Fee", amount: "N15,000", note: "Per session" },
        { item: "Library Fee", amount: "N5,000", note: "Per session" },
        { item: "ICT/Internet Fee", amount: "N7,500", note: "Per session" },
        { item: "Medical/Health Insurance", amount: "N5,000", note: "Per session" },
        { item: "Student Union Dues", amount: "N2,000", note: "Per session" },
        { item: "Sports Fee", amount: "N2,000", note: "Per session" },
        { item: "Examination Fee", amount: "N10,000", note: "Per session" },
        { item: "Development Levy", amount: "N15,000", note: "Per session" },
        { item: "Accommodation (Optional)", amount: "N25,000 - N40,000", note: "Per session" }
    ];

    const banksForPayment = [
        "ABSU Micro-Finance Bank, Uturu",
        "Signature Bank",
        "First Bank Plc",
        "Eco Bank Plc",
        "Zenith Bank Plc",
        "Fidelity Bank Plc",
        "Union Bank Plc",
        "UBA Plc"
    ];

    const requiredDocuments = [
        "JAMB UTME Result Slip (with ABSU as first choice or after change of institution)",
        "O'Level Results (WAEC, NECO, or NABTEB) - minimum 5 credits including English & Maths",
        "Birth Certificate or Declaration of Age",
        "Local Government Identification Letter",
        "Recent Passport Photographs (8 copies)",
        "Post-UTME Screening Acknowledgment Slip",
        "JAMB Admission Letter (for Direct Entry candidates)",
        "A'Level/ND/NCE Results (for Direct Entry candidates)"
    ];

    return (
        <div className="admissions-page">
            <Navbar />

            {/* Hero Section */}
            

            <section className="admissions__hero">
                <div className="admissions__hero-overlay">
                    <div className="admissions__hero-content">
                        <h1 className="admissions__hero-title">Admissions</h1>
                        <p className="admissions__hero-subtitle">
                            Begin Your Engineering Journey at ABSU Faculty of Engineering
                        </p>
                    </div>
                </div>
            </section>

            {/* Key Dates Alert */}
            <section className="admissions__alert">
                <div className="admissions__container">
                    <div className="admissions__alert-content">
                        <div className="admissions__alert-icon">📢</div>
                        <div className="admissions__alert-text">
                            <strong>2025/2026 Admission Screening Ongoing!</strong>
                            Post-UTME screening registration is currently open for eligible candidates [citation:1][citation:5].
                        </div>
                    </div>
                </div>
            </section>

            {/* Tab Navigation */}
            <section className="admissions__tab-nav">
                <div className="admissions__container">
                    <div className="admissions__tabs">
                        <button
                            className={`admissions__tab ${activeTab === 'how-to-apply' ? 'admissions__tab--active' : ''}`}
                            onClick={() => setActiveTab('how-to-apply')}
                        >
                            How to Apply
                        </button>
                        <button
                            className={`admissions__tab ${activeTab === 'requirements' ? 'admissions__tab--active' : ''}`}
                            onClick={() => setActiveTab('requirements')}
                        >
                            Requirements
                        </button>
                        <button
                            className={`admissions__tab ${activeTab === 'fees' ? 'admissions__tab--active' : ''}`}
                            onClick={() => setActiveTab('fees')}
                        >
                            Fees Structure
                        </button>
                        <button
                            className={`admissions__tab ${activeTab === 'scholarships' ? 'admissions__tab--active' : ''}`}
                            onClick={() => setActiveTab('scholarships')}
                        >
                            Scholarships
                        </button>
                    </div>
                </div>
            </section>

            {/* Tab Content - How to Apply */}
            {activeTab === 'how-to-apply' && (
                <section className="admissions__section">
                    <div className="admissions__container">
                        <div className="admissions__content-grid">
                            <div className="admissions__main-content">
                                <h2 className="admissions__section-title">How to Apply for Admission</h2>

                                <div className="admissions__step">
                                    <div className="admissions__step-number">1</div>
                                    <div className="admissions__step-content">
                                        <h3>Check Eligibility</h3>
                                        <p>Ensure you meet the minimum requirements: minimum UTME score of 140 (higher for competitive courses like Civil and Computer Engineering which require 180) [citation:9] and five O'Level credit passes including English Language and Mathematics [citation:7].</p>
                                    </div>
                                </div>

                                <div className="admissions__step">
                                    <div className="admissions__step-number">2</div>
                                    <div className="admissions__step-content">
                                        <h3>Register for Post-UTME Screening</h3>
                                        <p>Visit the official ABSU website at <a href="http://www.abiastateuniversity.edu.ng" target="_blank" rel="noopener noreferrer">www.abiastateuniversity.edu.ng</a> or the application portal at <a href="http://www.portal.abiastateuniversity.edu.ng" target="_blank" rel="noopener noreferrer">www.portal.abiastateuniversity.edu.ng</a> [citation:1][citation:5].</p>
                                    </div>
                                </div>

                                <div className="admissions__step">
                                    <div className="admissions__step-number">3</div>
                                    <div className="admissions__step-content">
                                        <h3>Make Payment</h3>
                                        <p>Pay the non-refundable screening fee of <strong>N2,000</strong> through any of the following banks [citation:1][citation:5]:</p>
                                        <ul className="admissions__list">
                                            {banksForPayment.map((bank, index) => (
                                                <li key={index}>{bank}</li>
                                            ))}
                                            <li>Payment via bank debit cards</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="admissions__step">
                                    <div className="admissions__step-number">4</div>
                                    <div className="admissions__step-content">
                                        <h3>Complete Online Registration</h3>
                                        <p>Fill the online application form with accurate personal and academic details. Upload your UTME scores and O'Level results to the application portal and JAMB portal [citation:1].</p>
                                    </div>
                                </div>

                                <div className="admissions__step">
                                    <div className="admissions__step-number">5</div>
                                    <div className="admissions__step-content">
                                        <h3>Print Acknowledgment Slip</h3>
                                        <p>After successful registration, print your Post-UTME screening acknowledgment slip. Keep it for future reference.</p>
                                    </div>
                                </div>

                                <div className="admissions__step">
                                    <div className="admissions__step-number">6</div>
                                    <div className="admissions__step-content">
                                        <h3>Wait for Admission List</h3>
                                        <p>Monitor the university website and portal for the release of admission lists. Successful candidates will be notified via the portal [citation:10].</p>
                                    </div>
                                </div>

                                <div className="admissions__step">
                                    <div className="admissions__step-number">7</div>
                                    <div className="admissions__step-content">
                                        <h3>Accept Admission & Pay Acceptance Fee</h3>
                                        <p>Once offered admission, log in to the portal to accept the offer and pay the non-refundable acceptance fee of <strong>N30,000</strong> [citation:10].</p>
                                    </div>
                                </div>

                                <div className="admissions__note">
                                    <h4>Important Notes:</h4>
                                    <ul>
                                        <li>Candidates who do not register for the Post-UTME screening will not be considered for admission [citation:5]</li>
                                        <li>Direct Entry candidates must also register for the screening exercise [citation:2]</li>
                                        <li>Candidates who did not initially choose ABSU can apply after changing their institution to ABSU on the JAMB portal [citation:1][citation:7]</li>
                                        <li>For further details, email: <a href="mailto:registrar@abiastateuniversity.edu.ng">registrar@abiastateuniversity.edu.ng</a></li>
                                    </ul>
                                </div>
                            </div>

                            <div className="admissions__sidebar">
                                <div className="admissions__card">
                                    <h3>Application Deadlines</h3>
                                    <div className="admissions__deadline">
                                        <span className="admissions__deadline-label">Post-UTME Registration:</span>
                                        <span className="admissions__deadline-date">Currently Open (2025/2026 Session)</span>
                                    </div>
                                    <div className="admissions__deadline">
                                        <span className="admissions__deadline-label">Application Fee:</span>
                                        <span className="admissions__deadline-date">N2,000 (Non-refundable)</span>
                                    </div>
                                    <p className="admissions__card-note">*Dates are subject to change. Check portal regularly.</p>
                                </div>

                                <div className="admissions__card">
                                    <h3>Quick Links</h3>
                                    <ul className="admissions__quick-links">
                                        <li><a href="http://www.abiastateuniversity.edu.ng" target="_blank" rel="noopener noreferrer">ABSU Official Website</a></li>
                                        <li><a href="http://www.portal.abiastateuniversity.edu.ng" target="_blank" rel="noopener noreferrer">Application Portal</a></li>
                                        <li><a href="https://www.jamb.gov.ng" target="_blank" rel="noopener noreferrer">JAMB Website</a></li>
                                        <li><Link to="/contact">Contact Admissions Office</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Tab Content - Requirements */}
            {activeTab === 'requirements' && (
                <section className="admissions__section">
                    <div className="admissions__container">
                        <div className="admissions__content-grid">
                            <div className="admissions__main-content">
                                <h2 className="admissions__section-title">Admission Requirements</h2>

                                <div className="admissions__requirements-group">
                                    <h3>UTME Entry Requirements</h3>
                                    <ul className="admissions__list admissions__list--check">
                                        <li>Minimum UTME score of <strong>140</strong> (some departments require higher - see table below) [citation:9]</li>
                                        <li>Five (5) O'Level credit passes in relevant subjects including English Language and Mathematics, in not more than two sittings (WAEC, NECO, or NABTEB) [citation:7][citation:9]</li>
                                        <li>Must have selected ABSU as first choice institution (or apply for change of institution through JAMB) [citation:1][citation:2]</li>
                                        <li>Must participate in the ABSU Post-UTME screening exercise [citation:5]</li>
                                        <li>Ensure UTME subject combination aligns with chosen course [citation:9]</li>
                                    </ul>
                                </div>

                                <div className="admissions__requirements-group">
                                    <h3>Direct Entry Requirements</h3>
                                    <ul className="admissions__list admissions__list--check">
                                        <li>At least two (2) A'Level passes in relevant subjects [citation:9]</li>
                                        <li>ND/HND holders must have minimum of Lower Credit in relevant field [citation:9]</li>
                                        <li>JUPEB/IJMB candidates must have good grades in at least two relevant subjects [citation:9]</li>
                                        <li>Five (5) O'Level credit passes including English Language and Mathematics [citation:9]</li>
                                        <li>Must apply through JAMB Direct Entry and obtain ABSU Direct Entry form [citation:8]</li>
                                    </ul>
                                </div>

                                <div className="admissions__requirements-group">
                                    <h3>Engineering Department Cut-Off Marks</h3>
                                    <div className="admissions__table-container">
                                        <table className="admissions__table">
                                            <thead>
                                                <tr>
                                                    <th>Department</th>
                                                    <th>Minimum UTME Score</th>
                                                    <th>O'Level Requirements</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {engineeringCutOffMarks.map((dept, index) => (
                                                    <tr key={index}>
                                                        <td>{dept.department}</td>
                                                        <td>{dept.utmeScore}</td>
                                                        <td>{dept.oLevelRequirements}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <p className="admissions__table-note">*Meeting the minimum cut-off mark does not guarantee automatic admission. Admission is based on merit and departmental capacity [citation:9].</p>
                                </div>

                                <div className="admissions__requirements-group">
                                    <h3>Required Documents for Screening</h3>
                                    <ul className="admissions__list">
                                        {requiredDocuments.map((doc, index) => (
                                            <li key={index}>{doc}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="admissions__sidebar">
                                <div className="admissions__card">
                                    <h3>O'Level Subject Combinations</h3>
                                    <p><strong>Engineering Programs:</strong> English Language, Mathematics, Physics, Chemistry, and any one of Biology/Further Mathematics/Geography/Economics.</p>
                                </div>

                                <div className="admissions__card">
                                    <h3>Age Requirement</h3>
                                    <p>Candidates must be at least <strong>16 years</strong> of age at the time of admission.</p>
                                </div>

                                <div className="admissions__card">
                                    <h3>Need Help?</h3>
                                    <p>Contact the Admissions Office for clarification on requirements:</p>
                                    <p>📞 +234 803 123 4503</p>
                                    <p>✉️ admissions@abiastateuniversity.edu.ng</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Tab Content - Fees */}
            {activeTab === 'fees' && (
                <section className="admissions__section">
                    <div className="admissions__container">
                        <div className="admissions__content-grid">
                            <div className="admissions__main-content">
                                <h2 className="admissions__section-title">Fees Structure</h2>
                                <p className="admissions__intro">Below is the estimated fees structure for the Faculty of Engineering. All fees are subject to review by the university administration.</p>

                                <div className="admissions__fee-category">
                                    <h3>Compulsory Fees per Session</h3>
                                    <div className="admissions__table-container">
                                        <table className="admissions__table admissions__table--fees">
                                            <thead>
                                                <tr>
                                                    <th>Fee Item</th>
                                                    <th>Amount (₦)</th>
                                                    <th>Notes</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {fees.map((fee, index) => (
                                                    <tr key={index}>
                                                        <td>{fee.item}</td>
                                                        <td>{fee.amount}</td>
                                                        <td>{fee.note}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                <div className="admissions__fee-note">
                                    <h4>Payment Information:</h4>
                                    <ul>
                                        <li>All fees are payable at designated banks or via the university payment portal</li>
                                        <li>Fees are subject to change without prior notice</li>
                                        <li>International students pay additional charges - contact the International Student Office</li>
                                        <li>Installment payment options may be available - inquire at the Bursary Department</li>
                                    </ul>
                                </div>
                            </div>

                            <div className="admissions__sidebar">
                                <div className="admissions__card">
                                    <h3>Estimated Total per Session</h3>
                                    <div className="admissions__total-fee">
                                        <span>With Accommodation:</span>
                                        <strong>~N150,000 - N180,000</strong>
                                    </div>
                                    <div className="admissions__total-fee">
                                        <span>Without Accommodation:</span>
                                        <strong>~N120,000 - N140,000</strong>
                                    </div>
                                </div>

                                <div className="admissions__card">
                                    <h3>Payment Methods</h3>
                                    <p>Payments can be made via:</p>
                                    <ul>
                                        <li>ABSU Micro-Finance Bank, Uturu</li>
                                        <li>Online payment portal (debit cards)</li>
                                        <li>Designated commercial banks</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Tab Content - Scholarships */}
            {activeTab === 'scholarships' && (
                <section className="admissions__section">
                    <div className="admissions__container">
                        <div className="admissions__content-grid">
                            <div className="admissions__main-content">
                                <h2 className="admissions__section-title">Scholarships & Financial Aid</h2>
                                <p className="admissions__intro">ABSU Faculty of Engineering students have access to various scholarship opportunities. Below are some available scholarships:</p>

                                <div className="admissions__scholarships-grid">
                                    {scholarships.map((scholarship, index) => (
                                        <div key={index} className="admissions__scholarship-card">
                                            <h3 className="admissions__scholarship-title">{scholarship.name}</h3>
                                            <div className="admissions__scholarship-detail">
                                                <strong>Eligibility:</strong> {scholarship.eligibility}
                                            </div>
                                            <div className="admissions__scholarship-detail">
                                                <strong>Benefits:</strong> {scholarship.benefits}
                                            </div>
                                            <div className="admissions__scholarship-detail">
                                                <strong>Deadline:</strong> {scholarship.deadline}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="admissions__scholarship-note">
                                    <h4>How to Apply for Scholarships</h4>
                                    <p>Most scholarships require separate applications. Students should:</p>
                                    <ol>
                                        <li>Monitor official scholarship announcement portals</li>
                                        <li>Maintain excellent academic standing (minimum 3.5 CGPA for most scholarships)</li>
                                        <li>Prepare required documents (academic transcripts, recommendation letters, personal statements)</li>
                                        <li>Meet application deadlines</li>
                                    </ol>
                                    <p className="admissions__scholarship-contact">For more information, visit the Student Affairs Office or check the university website regularly for scholarship announcements.</p>
                                </div>
                            </div>

                            <div className="admissions__sidebar">
                                <div className="admissions__card">
                                    <h3>Tips for Scholarship Success</h3>
                                    <ul>
                                        <li>Maintain a high CGPA (3.5 and above)</li>
                                        <li>Get involved in extracurricular activities</li>
                                        <li>Build relationships with faculty for recommendations</li>
                                        <li>Apply early and meet all deadlines</li>
                                        <li>Prepare a strong personal statement</li>
                                    </ul>
                                </div>

                                <div className="admissions__card">
                                    <h3>External Scholarship Sources</h3>
                                    <ul>
                                        <li>Federal Scholarship Board</li>
                                        <li>NNPC/TotalEnergies</li>
                                        <li>MTN Foundation</li>
                                        <li>Agip/NAOC</li>
                                        <li>PTDF Scholarship</li>
                                        <li>Shell Nigeria</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Call to Action */}
            <section className="admissions__cta">
                <div className="admissions__container">
                    <div className="admissions__cta-content">
                        <h2>Ready to Apply?</h2>
                        <p>
                            Take the first step toward your engineering career at ABSU.
                            Start your application today!
                        </p>
                        <div className="admissions__cta-buttons">
                            <a href="http://www.portal.abiastateuniversity.edu.ng" target="_blank" rel="noopener noreferrer" className="admissions__btn admissions__btn--primary">
                                Apply Now
                            </a>
                            <Link to="/contact" className="admissions__btn admissions__btn--secondary">
                                Contact Admissions Office
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default AdmissionsPage;