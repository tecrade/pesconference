import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import CallForPapers from './CallForPapers';
import ImportantDates from './ImportantDates';
import Guidelines from './Guidelines';
import Template from './Template';
import ReviewProcess from './ReviewProcess';
import CameraReady from './CameraReady';
import Publication from './Publication';
import './Authors.css';

const Authors = () => {
  const location = useLocation();

  const submenuItems = [
    { name: 'Call for Papers', path: '/authors/call-for-papers' },
    { name: 'Important Dates', path: '/authors/important-dates' },
    { name: 'Paper Submission Guidelines', path: '/authors/guidelines' },
    { name: 'IEEE Paper Template', path: '/authors/template' },
    { name: 'Review Process', path: '/authors/review-process' },
    { name: 'Camera-Ready Submission', path: '/authors/camera-ready' },
    { name: 'Publication & Indexing', path: '/authors/publication' },
  ];

  return (
    <div className="authors-page">
      <div className="authors-header">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            For Authors
          </motion.h1>
          <motion.p
            className="page-subtitle"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Submit your research and contribute to the advancement of power and energy systems
          </motion.p>
        </div>
      </div>

      <div className="authors-content-wrapper">
        <div className="container">
          <div className="authors-layout">
            <aside className="authors-sidebar">
              <nav className="sidebar-nav">
                {submenuItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </aside>

            <main className="authors-main">
              <Routes>
                <Route path="call-for-papers" element={<CallForPapers />} />
                <Route path="important-dates" element={<ImportantDates />} />
                <Route path="guidelines" element={<Guidelines />} />
                <Route path="template" element={<Template />} />
                <Route path="review-process" element={<ReviewProcess />} />
                <Route path="camera-ready" element={<CameraReady />} />
                <Route path="publication" element={<Publication />} />
                <Route path="*" element={<CallForPapers />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Authors;
