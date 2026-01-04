import { motion } from 'framer-motion';
import { FileCheck, CheckCircle } from 'lucide-react';
import './Guidelines.css';

const Guidelines = () => {
  const guidelines = [
    {
      title: 'Paper Format',
      items: [
        'Papers must be written in English',
        'Use IEEE conference paper template',
        'Maximum 8 pages for full papers, 5 pages for short papers',
        'All pages must be in PDF format',
        'Font size should be 10pt or larger',
      ],
    },
    {
      title: 'Content Requirements',
      items: [
        'Original, unpublished work',
        'Clear problem statement and contribution',
        'Adequate experimental results or case studies',
        'Proper citations and references',
        'Well-structured abstract and conclusion',
      ],
    },
    {
      title: 'Submission Process',
      items: [
        'Submit through the online submission system',
        'Provide all author information',
        'Select appropriate topic area',
        'Upload PDF file (max 5MB)',
        'Complete submission before deadline',
      ],
    },
    {
      title: 'Review Criteria',
      items: [
        'Technical quality and originality',
        'Relevance to conference topics',
        'Clarity of presentation',
        'Adequacy of experimental validation',
        'Quality of writing and organization',
      ],
    },
  ];

  return (
    <motion.div
      className="guidelines-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <FileCheck className="page-icon" />
        <h2>Paper Submission Guidelines</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          Please carefully review the following guidelines before submitting your paper
          to IPEC 2026. Adherence to these guidelines is essential for a smooth review
          process.
        </p>
      </div>

      <section className="guidelines-section">
        {guidelines.map((section, index) => (
          <motion.div
            key={index}
            className="guideline-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <h3>{section.title}</h3>
            <ul className="guideline-list">
              {section.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <CheckCircle className="check-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </section>

      <section className="info-section">
        <h3>Additional Requirements</h3>
        <div className="requirements-grid">
          <div className="requirement-item">
            <h4>Author Information</h4>
            <p>All authors must be listed with their affiliations and contact information</p>
          </div>
          <div className="requirement-item">
            <h4>Conflict of Interest</h4>
            <p>Authors must declare any potential conflicts of interest during submission</p>
          </div>
          <div className="requirement-item">
            <h4>Ethical Guidelines</h4>
            <p>Papers must comply with IEEE ethical guidelines for research</p>
          </div>
          <div className="requirement-item">
            <h4>Plagiarism</h4>
            <p>All submissions will be checked for plagiarism. Plagiarized papers will be rejected</p>
          </div>
        </div>
      </section>

      <section className="info-section">
        <div className="highlight-box">
          <p>
            <strong>Important:</strong> Papers that do not follow the guidelines may be
            rejected without review. Please ensure your submission meets all requirements
            before the deadline.
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default Guidelines;

