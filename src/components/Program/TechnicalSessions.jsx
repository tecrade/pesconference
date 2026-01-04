import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import './TechnicalSessions.css';

const TechnicalSessions = () => {
  const sessions = [
    { id: 'TS1', title: 'Power System Planning and Operation', chair: 'TBA' },
    { id: 'TS2', title: 'Renewable Energy Integration', chair: 'TBA' },
    { id: 'TS3', title: 'Smart Grid Technologies', chair: 'TBA' },
    { id: 'TS4', title: 'Power Electronics and Drives', chair: 'TBA' },
    { id: 'TS5', title: 'Energy Storage Systems', chair: 'TBA' },
    { id: 'TS6', title: 'Microgrids and Distributed Generation', chair: 'TBA' },
  ];

  return (
    <motion.div
      className="technical-sessions-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <FileText className="page-icon" />
        <h2>Technical Sessions</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          Technical sessions feature presentations of accepted papers covering various
          topics in power and energy systems. Each session includes multiple paper
          presentations followed by Q&A.
        </p>
      </div>

      <div className="sessions-grid">
        {sessions.map((session, index) => (
          <motion.div
            key={index}
            className="session-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="session-id">{session.id}</div>
            <h3>{session.title}</h3>
            <p className="session-chair">Session Chair: {session.chair}</p>
          </motion.div>
        ))}
      </div>

      <section className="info-section">
        <div className="highlight-box">
          <p>
            <strong>Note:</strong> Detailed technical session schedule with paper
            titles and authors will be available closer to the conference date.
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default TechnicalSessions;

