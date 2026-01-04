import { motion } from 'framer-motion';
import { Car } from 'lucide-react';
import './Transportation.css';

const Transportation = () => {
  return (
    <motion.div
      className="transportation-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <Car className="page-icon" />
        <h2>Local Transportation</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          Information about local transportation options in Trivandrum, including
          taxis, auto-rickshaws, and public transport.
        </p>
      </div>

      <section className="info-section">
        <div className="highlight-box">
          <p>
            <strong>Note:</strong> Detailed local transportation information will be
            available closer to the conference date. Please check back for updates.
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default Transportation;

