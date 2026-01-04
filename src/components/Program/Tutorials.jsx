import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import './Tutorials.css';

const Tutorials = () => {
  return (
    <motion.div
      className="tutorials-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <BookOpen className="page-icon" />
        <h2>Tutorials & Workshops</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          IPEC 2026 will feature tutorials and workshops on cutting-edge topics in
          power and energy systems, providing hands-on learning opportunities for
          participants.
        </p>
      </div>

      <section className="info-section">
        <div className="highlight-box">
          <p>
            <strong>Note:</strong> Tutorial and workshop details will be announced
            closer to the conference date. Please check back for updates.
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default Tutorials;

