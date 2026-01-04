import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Overview from './Overview';
import IEEEPES from './IEEEPES';
import KeralaSection from './KeralaSection';
import OrganizingCommittee from './OrganizingCommittee';
import AdvisoryCommittee from './AdvisoryCommittee';
import './About.css';

const About = () => {
  const location = useLocation();

  const submenuItems = [
    { name: 'Conference Overview', path: '/about/overview' },
    { name: 'IEEE Power & Energy Society', path: '/about/ieee-pes' },
    { name: 'IEEE PES Kerala Section', path: '/about/kerala-section' },
    { name: 'Organizing Committee', path: '/about/organizing-committee' },
    { name: 'Advisory Committee', path: '/about/advisory-committee' },
  ];

  return (
    <div className="about-page">
      <div className="about-header">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            About IPEC 2026
          </motion.h1>
          <motion.p
            className="page-subtitle"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Learn more about the conference, IEEE PES, and our organizing committees
          </motion.p>
        </div>
      </div>

      <div className="about-content-wrapper">
        <div className="container">
          <div className="about-layout">
            <aside className="about-sidebar">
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

            <main className="about-main">
              <Routes>
                <Route path="overview" element={<Overview />} />
                <Route path="ieee-pes" element={<IEEEPES />} />
                <Route path="kerala-section" element={<KeralaSection />} />
                <Route path="organizing-committee" element={<OrganizingCommittee />} />
                <Route path="advisory-committee" element={<AdvisoryCommittee />} />
                <Route path="*" element={<Overview />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
