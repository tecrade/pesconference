import { motion } from 'framer-motion';
import { BookOpen, Database } from 'lucide-react';
import './Publication.css';

const Publication = () => {
  return (
    <motion.div
      className="publication-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <BookOpen className="page-icon" />
        <h2>Publication & Indexing</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          All accepted and presented papers at IPEC 2026 will be published in the
          conference proceedings and submitted to IEEE Xplore Digital Library.
        </p>
      </div>

      <section className="publication-section">
        <div className="publication-card">
          <Database className="pub-icon" />
          <h3>IEEE Xplore Digital Library</h3>
          <p>
            All accepted papers will be submitted to IEEE Xplore Digital Library,
            which is indexed by major databases including Scopus, Web of Science,
            and Google Scholar.
          </p>
        </div>
      </section>

      <section className="info-section">
        <h3>Indexing & Databases</h3>
        <div className="indexing-grid">
          <div className="index-item">
            <h4>IEEE Xplore</h4>
            <p>Primary publication platform for IEEE conference proceedings</p>
          </div>
          <div className="index-item">
            <h4>Scopus</h4>
            <p>Abstract and citation database of peer-reviewed literature</p>
          </div>
          <div className="index-item">
            <h4>Web of Science</h4>
            <p>Citation indexing service covering multiple disciplines</p>
          </div>
          <div className="index-item">
            <h4>Google Scholar</h4>
            <p>Freely accessible web search engine for scholarly literature</p>
          </div>
        </div>
      </section>

      <section className="info-section">
        <h3>Publication Requirements</h3>
        <ul className="requirements-list">
          <li>Paper must be presented at the conference by at least one author</li>
          <li>Camera-ready version must meet IEEE Xplore formatting requirements</li>
          <li>Copyright form must be completed and submitted</li>
          <li>At least one author must be registered for the conference</li>
        </ul>
      </section>

      <section className="info-section">
        <h3>Open Access</h3>
        <p>
          Authors have the option to make their papers open access in IEEE Xplore
          for an additional fee. Open access papers are freely available to all
          readers without subscription.
        </p>
      </section>
    </motion.div>
  );
};

export default Publication;

