import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Venue from './Venue';
import Reach from './Reach';
import Accommodation from './Accommodation';
import Transportation from './Transportation';
import Visa from './Visa';
import './Travel.css';

const Travel = () => {
  const location = useLocation();

  const submenuItems = [
    { name: 'Conference Venue', path: '/travel/venue' },
    { name: 'How to Reach Trivandrum', path: '/travel/reach' },
    { name: 'Accommodation / Hotels', path: '/travel/accommodation' },
    { name: 'Local Transportation', path: '/travel/transportation' },
    { name: 'Visa Information', path: '/travel/visa' },
  ];

  return (
    <div className="travel-page">
      <div className="travel-header">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Travel Information
          </motion.h1>
          <motion.p
            className="page-subtitle"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Everything you need to know about traveling to IPEC 2026
          </motion.p>
        </div>
      </div>

      <div className="travel-content-wrapper">
        <div className="container">
          <div className="travel-layout">
            <aside className="travel-sidebar">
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

            <main className="travel-main">
              <Routes>
                <Route path="venue" element={<Venue />} />
                <Route path="reach" element={<Reach />} />
                <Route path="accommodation" element={<Accommodation />} />
                <Route path="transportation" element={<Transportation />} />
                <Route path="visa" element={<Visa />} />
                <Route path="*" element={<Venue />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Travel;
