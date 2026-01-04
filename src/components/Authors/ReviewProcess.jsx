import { motion } from 'framer-motion';
import { Search, CheckCircle, Clock } from 'lucide-react';
import './ReviewProcess.css';

const ReviewProcess = () => {
  const steps = [
    { icon: Search, title: 'Initial Screening', description: 'Papers are checked for format compliance and scope' },
    { icon: Clock, title: 'Peer Review', description: 'Each paper is reviewed by 2-3 independent reviewers' },
    { icon: CheckCircle, title: 'Decision', description: 'Accept, reject, or revision required based on reviews' },
  ];

  return (
    <motion.div
      className="review-process-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <Search className="page-icon" />
        <h2>Review Process</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          All papers submitted to IPEC 2026 undergo a rigorous peer review process
          to ensure high quality and relevance to the conference topics.
        </p>
      </div>

      <section className="process-section">
        <h3>Review Process Steps</h3>
        <div className="steps-timeline">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="step-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="step-icon">
                <step.icon />
              </div>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="info-section">
        <h3>Review Criteria</h3>
        <div className="criteria-grid">
          <div className="criterion-item">
            <h4>Technical Quality</h4>
            <p>Novelty, correctness, and significance of the contribution</p>
          </div>
          <div className="criterion-item">
            <h4>Relevance</h4>
            <p>Appropriateness to conference topics and scope</p>
          </div>
          <div className="criterion-item">
            <h4>Presentation</h4>
            <p>Clarity, organization, and quality of writing</p>
          </div>
          <div className="criterion-item">
            <h4>Validation</h4>
            <p>Adequacy of experimental results or case studies</p>
          </div>
        </div>
      </section>

      <section className="info-section">
        <h3>Review Timeline</h3>
        <p>
          The review process typically takes 6-8 weeks from the submission deadline.
          Authors will be notified of the decision via email. Review decisions are final
          and cannot be appealed.
        </p>
      </section>
    </motion.div>
  );
};

export default ReviewProcess;

