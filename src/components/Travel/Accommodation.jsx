import { motion } from 'framer-motion';
import { Hotel } from 'lucide-react';
import './Accommodation.css';

const Accommodation = () => {
  return (
    <motion.div
      className="accommodation-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <Hotel className="page-icon" />
        <h2>Accommodation / Hotels</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          Special rates have been negotiated with the conference venue and nearby hotels
          for IPEC 2026 participants. Early booking is recommended.
        </p>
      </div>

      <div className="hotel-card">
        <h3>Hyatt Regency Trivandrum (Conference Venue)</h3>
        <p>Special conference rates available. Contact the hotel directly and mention IPEC 2026.</p>
      </div>

      <section className="info-section">
        <div className="highlight-box">
          <p>
            <strong>Note:</strong> Detailed accommodation information and booking links
            will be available closer to the conference date. Please check back for updates.
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default Accommodation;

