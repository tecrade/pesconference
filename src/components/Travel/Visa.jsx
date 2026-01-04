import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import './Visa.css';

const Visa = () => {
  return (
    <motion.div
      className="visa-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <FileText className="page-icon" />
        <h2>Visa Information</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          International participants may require a visa to enter India. Please check
          visa requirements and apply well in advance of the conference.
        </p>
      </div>

      <section className="info-section">
        <h3>Visa Application</h3>
        <p>
          For visa application, please visit the official website of the Indian
          Ministry of Home Affairs or contact the nearest Indian embassy/consulate
          in your country.
        </p>
        <p>
          Conference invitation letters for visa purposes will be provided upon request
          after registration confirmation.
        </p>
      </section>

      <section className="info-section">
        <div className="highlight-box">
          <p>
            <strong>Note:</strong> Visa processing can take several weeks. Please apply
            for your visa at least 2-3 months before the conference date.
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default Visa;

