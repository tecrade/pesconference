import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Schedule from './Schedule';
import KeynoteSpeakers from './KeynoteSpeakers';
import TechnicalSessions from './TechnicalSessions';
import Tutorials from './Tutorials';
import PanelDiscussions from './PanelDiscussions';
import './Program.css';

const Program = () => {
  const location = useLocation();

  const submenuItems = [
    { name: 'Program Schedule', path: '/program/schedule' },
    { name: 'Keynote Speakers', path: '/program/keynote-speakers' },
    { name: 'Technical Sessions', path: '/program/technical-sessions' },
    { name: 'Tutorials & Workshops', path: '/program/tutorials' },
    { name: 'Panel Discussions', path: '/program/panel-discussions' },
  ];

  return (
    <div className="program-page">
      <div className="program-header">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Program
          </motion.h1>
          <motion.p
            className="page-subtitle"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Explore the comprehensive program of IPEC 2026
          </motion.p>
        </div>
      </div>

      <div className="program-content-wrapper">
        <div className="container">
          <div className="program-layout">
            <aside className="program-sidebar">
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

            <main className="program-main">
              <Routes>
                <Route path="schedule" element={<Schedule />} />
                <Route path="keynote-speakers" element={<KeynoteSpeakers />} />
                <Route path="technical-sessions" element={<TechnicalSessions />} />
                <Route path="tutorials" element={<Tutorials />} />
                <Route path="panel-discussions" element={<PanelDiscussions />} />
                <Route path="*" element={<Schedule />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Program;
