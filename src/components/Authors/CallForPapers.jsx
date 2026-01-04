import { motion } from 'framer-motion';
import { FileText, CheckCircle } from 'lucide-react';
import './CallForPapers.css';

const CallForPapers = () => {
  const topics = [
    'Power System Planning, Operation, and Control',
    'Renewable Energy Integration and Grid Integration',
    'Smart Grid Technologies and Applications',
    'Power Electronics and Drives',
    'Energy Storage Systems',
    'Power Quality and Reliability',
    'Electric Vehicles and Charging Infrastructure',
    'Microgrids and Distributed Generation',
    'High Voltage Engineering',
    'Energy Management Systems',
    'Power System Protection and Relaying',
    'FACTS and HVDC Systems',
    'Power System Economics and Electricity Markets',
    'Grid Modernization and Digitalization',
  ];

  return (
    <motion.div
      className="call-for-papers-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <FileText className="page-icon" />
        <h2>Call for Papers</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          The IEEE Power and Energy Society Conference (IPEC) 2026 invites researchers,
          engineers, practitioners, and students to submit original, unpublished research
          papers on all aspects of power and energy systems.
        </p>
      </div>

      <section className="info-section">
        <h3>Topics of Interest</h3>
        <p>
          We welcome submissions on a wide range of topics related to power and energy
          systems, including but not limited to:
        </p>
        <div className="topics-grid">
          {topics.map((topic, index) => (
            <motion.div
              key={index}
              className="topic-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <CheckCircle className="topic-icon" />
              <span>{topic}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="info-section">
        <h3>Paper Submission</h3>
        <div className="submission-info">
          <div className="info-card">
            <h4>Submission Types</h4>
            <ul>
              <li>Full Papers (6-8 pages)</li>
              <li>Short Papers (4-5 pages)</li>
              <li>Poster Papers (2-3 pages)</li>
            </ul>
          </div>
          <div className="info-card">
            <h4>Submission Requirements</h4>
            <ul>
              <li>Papers must be in IEEE format</li>
              <li>All papers must be submitted electronically</li>
              <li>Papers will undergo peer review</li>
              <li>Accepted papers will be published in IEEE Xplore</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="info-section">
        <h3>Important Information</h3>
        <div className="highlight-box">
          <p>
            <strong>All accepted and presented papers will be submitted for inclusion
            in IEEE Xplore Digital Library.</strong> Papers must be presented at the
            conference to be included in the proceedings.
          </p>
        </div>
      </section>

      <section className="info-section">
        <h3>Submission Process</h3>
        <ol className="process-list">
          <li>Prepare your paper according to the IEEE template</li>
          <li>Review the submission guidelines</li>
          <li>Submit your paper through the online submission system</li>
          <li>Wait for review results</li>
          <li>If accepted, prepare camera-ready version</li>
          <li>Register for the conference</li>
        </ol>
      </section>

      <section className="cta-section">
        <motion.a
          href="/authors/important-dates"
          className="cta-link"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View Important Dates
        </motion.a>
        <motion.a
          href="/authors/guidelines"
          className="cta-link secondary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Read Submission Guidelines
        </motion.a>
      </section>
    </motion.div>
  );
};

export default CallForPapers;

