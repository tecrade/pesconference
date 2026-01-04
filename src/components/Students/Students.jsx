import { motion } from 'framer-motion';
import { GraduationCap, Award, Users } from 'lucide-react';
import './Students.css';

const Students = () => {
  return (
    <div className="students-page">
      <div className="students-header">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Students & Young Professionals
          </motion.h1>
          <motion.p
            className="page-subtitle"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Special programs and opportunities for students and young professionals
          </motion.p>
        </div>
      </div>

      <div className="students-content">
        <div className="container">
          <section className="info-section">
            <h2>Student Programs</h2>
            <div className="programs-grid">
              <div className="program-card">
                <GraduationCap className="program-icon" />
                <h3>Student Paper Competition</h3>
                <p>Submit your research and compete for best student paper awards</p>
              </div>
              <div className="program-card">
                <Award className="program-icon" />
                <h3>Student Travel Grants</h3>
                <p>Financial support available for student participants</p>
              </div>
              <div className="program-card">
                <Users className="program-icon" />
                <h3>Networking Events</h3>
                <p>Special networking sessions for students and young professionals</p>
              </div>
            </div>
          </section>

          <section className="info-section">
            <h2>Benefits for Students</h2>
            <ul className="benefits-list">
              <li>Discounted registration rates</li>
              <li>Opportunity to present research work</li>
              <li>Networking with industry professionals</li>
              <li>Access to all technical sessions</li>
              <li>Student paper competition</li>
              <li>Career development workshops</li>
            </ul>
          </section>

          <section className="info-section">
            <div className="highlight-box">
              <p>
                <strong>Note:</strong> Detailed information about student programs and
                travel grants will be available closer to the conference date. Please
                check back for updates.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Students;
