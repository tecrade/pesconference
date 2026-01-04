import { motion } from 'framer-motion';
import { FileCheck, Upload } from 'lucide-react';
import './CameraReady.css';

const CameraReady = () => {
  return (
    <motion.div
      className="camera-ready-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <FileCheck className="page-icon" />
        <h2>Camera-Ready Submission</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          Authors of accepted papers must submit the final camera-ready version
          incorporating reviewer comments and following all formatting requirements.
        </p>
      </div>

      <section className="info-section">
        <h3>Submission Requirements</h3>
        <div className="requirements-list">
          <div className="requirement-card">
            <Upload className="req-icon" />
            <div>
              <h4>Final PDF</h4>
              <p>Submit the final version in PDF format with all corrections incorporated</p>
            </div>
          </div>
          <div className="requirement-card">
            <FileCheck className="req-icon" />
            <div>
              <h4>IEEE Xplore Compliance</h4>
              <p>Ensure your paper meets IEEE Xplore formatting requirements</p>
            </div>
          </div>
          <div className="requirement-card">
            <FileCheck className="req-icon" />
            <div>
              <h4>Copyright Form</h4>
              <p>Complete and submit the IEEE copyright transfer form</p>
            </div>
          </div>
        </div>
      </section>

      <section className="info-section">
        <h3>Important Checklist</h3>
        <ul className="checklist">
          <li>All reviewer comments have been addressed</li>
          <li>Paper follows IEEE template exactly</li>
          <li>All figures and tables are clear and readable</li>
          <li>References are complete and properly formatted</li>
          <li>PDF is generated correctly with embedded fonts</li>
          <li>Page count is within limits</li>
          <li>Copyright form is completed</li>
          <li>At least one author is registered</li>
        </ul>
      </section>

      <section className="info-section">
        <h3>Deadline</h3>
        <div className="deadline-box">
          <p><strong>Camera-ready submission deadline: December 15, 2025</strong></p>
          <p>Late submissions will not be included in the proceedings</p>
        </div>
      </section>
    </motion.div>
  );
};

export default CameraReady;

