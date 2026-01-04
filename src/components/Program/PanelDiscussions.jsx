import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import './PanelDiscussions.css';

const PanelDiscussions = () => {
  return (
    <motion.div
      className="panel-discussions-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <Users className="page-icon" />
        <h2>Panel Discussions</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          Panel discussions bring together experts from academia and industry to
          discuss current challenges, future trends, and opportunities in power
          and energy systems.
        </p>
      </div>

      <section className="info-section">
        <div className="highlight-box">
          <p>
            <strong>Note:</strong> Panel discussion topics and panelists will be
            announced closer to the conference date. Please check back for updates.
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default PanelDiscussions;

