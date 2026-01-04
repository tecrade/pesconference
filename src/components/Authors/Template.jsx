import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import './Template.css';

const Template = () => {
  return (
    <motion.div
      className="template-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <FileText className="page-icon" />
        <h2>IEEE Paper Template</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          All papers submitted to IPEC 2026 must follow the IEEE conference paper format.
          Please download and use the official IEEE template for your submission.
        </p>
      </div>

      <section className="template-section">
        <div className="template-card">
          <div className="template-icon">
            <FileText />
          </div>
          <h3>IEEE Conference Paper Template</h3>
          <p>
            Use this template for all paper submissions. The template includes proper
            formatting, margins, and style guidelines required by IEEE.
          </p>
          <motion.a
            href="https://www.ieee.org/conferences/publishing/templates.html"
            target="_blank"
            rel="noopener noreferrer"
            className="download-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download />
            Download Template
          </motion.a>
        </div>
      </section>

      <section className="info-section">
        <h3>Template Guidelines</h3>
        <div className="guidelines-list">
          <div className="guideline-item">
            <h4>Format Requirements</h4>
            <ul>
              <li>Use US Letter size (8.5" x 11")</li>
              <li>Two-column format</li>
              <li>10pt font size minimum</li>
              <li>Single-spaced text</li>
              <li>1-inch margins on all sides</li>
            </ul>
          </div>
          <div className="guideline-item">
            <h4>Page Limits</h4>
            <ul>
              <li>Full Papers: 6-8 pages</li>
              <li>Short Papers: 4-5 pages</li>
              <li>Poster Papers: 2-3 pages</li>
              <li>All pages count including references</li>
            </ul>
          </div>
          <div className="guideline-item">
            <h4>Required Sections</h4>
            <ul>
              <li>Abstract (150-250 words)</li>
              <li>Introduction</li>
              <li>Methodology/System Description</li>
              <li>Results and Discussion</li>
              <li>Conclusion</li>
              <li>References</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="info-section">
        <h3>LaTeX Users</h3>
        <p>
          If you prefer using LaTeX, IEEE provides LaTeX templates and style files.
          You can download them from the IEEE website. Make sure to use the conference
          paper format, not the journal format.
        </p>
        <motion.a
          href="https://www.ieee.org/conferences/publishing/templates.html"
          target="_blank"
          rel="noopener noreferrer"
          className="link-btn"
          whileHover={{ scale: 1.05 }}
        >
          IEEE LaTeX Templates
        </motion.a>
      </section>

      <section className="info-section">
        <h3>Important Notes</h3>
        <div className="notes-box">
          <ul>
            <li>Do not modify the template margins or formatting</li>
            <li>Ensure all figures and tables are within page margins</li>
            <li>Use high-resolution images (minimum 300 DPI)</li>
            <li>Convert your document to PDF before submission</li>
            <li>Check that all fonts are embedded in the PDF</li>
            <li>Verify page count includes all pages</li>
          </ul>
        </div>
      </section>
    </motion.div>
  );
};

export default Template;

