import { motion } from 'framer-motion';
import './KeralaSection.css';

const KeralaSection = () => {
  return (
    <motion.div
      className="kerala-section-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2>IEEE PES Kerala Section</h2>
      
      <div className="content-section">
        <p className="lead">
          The IEEE Power & Energy Society Kerala Section is a vibrant community of power
          and energy professionals dedicated to advancing the field through technical
          activities, educational programs, and professional networking.
        </p>
      </div>

      <section className="info-section">
        <h3>About Our Section</h3>
        <p>
          The IEEE PES Kerala Section serves as a platform for power and energy professionals,
          researchers, and students in Kerala to collaborate, share knowledge, and contribute
          to the advancement of power and energy systems. Our section organizes various technical
          activities, workshops, and conferences throughout the year.
        </p>
      </section>

      <section className="info-section">
        <h3>Our Activities</h3>
        <ul className="info-list">
          <li>Technical seminars and workshops</li>
          <li>Industry-academia interaction programs</li>
          <li>Student chapter activities and competitions</li>
          <li>Professional development programs</li>
          <li>Annual technical conferences</li>
          <li>Collaboration with industry partners</li>
        </ul>
      </section>

      <section className="info-section">
        <h3>Membership Benefits</h3>
        <div className="benefits-grid">
          <div className="benefit-card">
            <h4>Networking</h4>
            <p>Connect with professionals and researchers in power and energy</p>
          </div>
          <div className="benefit-card">
            <h4>Learning</h4>
            <p>Access to technical seminars, workshops, and educational resources</p>
          </div>
          <div className="benefit-card">
            <h4>Career Growth</h4>
            <p>Professional development opportunities and industry insights</p>
          </div>
          <div className="benefit-card">
            <h4>Publications</h4>
            <p>Access to IEEE PES publications and technical resources</p>
          </div>
        </div>
      </section>

      <section className="info-section">
        <h3>Get Involved</h3>
        <p>
          We welcome active participation from IEEE PES members in Kerala. Whether you're
          a student, young professional, or experienced engineer, there are numerous
          opportunities to contribute and benefit from our activities.
        </p>
        <p>
          For more information about IEEE PES Kerala Section activities, please contact
          us through the{' '}
          <a href="/contact">Contact</a> page.
        </p>
      </section>
    </motion.div>
  );
};

export default KeralaSection;

