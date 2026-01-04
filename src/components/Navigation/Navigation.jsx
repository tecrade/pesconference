import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import './Navigation.css';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setIsScrolled(window.scrollY > heroHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', path: '/' },
    {
      name: 'About',
      path: '/about',
      submenu: [
        { name: 'Conference Overview', path: '/about/overview' },
        { name: 'IEEE Power & Energy Society', path: '/about/ieee-pes' },
        { name: 'IEEE PES Kerala Section', path: '/about/kerala-section' },
        { name: 'Organizing Committee', path: '/about/organizing-committee' },
        { name: 'Advisory Committee', path: '/about/advisory-committee' },
      ],
    },
    {
      name: 'Authors',
      path: '/authors',
      submenu: [
        { name: 'Call for Papers', path: '/authors/call-for-papers' },
        { name: 'Important Dates', path: '/authors/important-dates' },
        { name: 'Paper Submission Guidelines', path: '/authors/guidelines' },
        { name: 'IEEE Paper Template', path: '/authors/template' },
        { name: 'Review Process', path: '/authors/review-process' },
        { name: 'Camera-Ready Submission', path: '/authors/camera-ready' },
        { name: 'Publication & Indexing', path: '/authors/publication' },
      ],
    },
    { name: 'Registration', path: '/registration' },
    {
      name: 'Program',
      path: '/program',
      submenu: [
        { name: 'Program Schedule', path: '/program/schedule' },
        { name: 'Keynote Speakers', path: '/program/keynote-speakers' },
        { name: 'Technical Sessions', path: '/program/technical-sessions' },
        { name: 'Tutorials & Workshops', path: '/program/tutorials' },
        { name: 'Panel Discussions', path: '/program/panel-discussions' },
      ],
    },
    {
      name: 'Travel',
      path: '/travel',
      submenu: [
        { name: 'Conference Venue', path: '/travel/venue' },
        { name: 'How to Reach Trivandrum', path: '/travel/reach' },
        { name: 'Accommodation / Hotels', path: '/travel/accommodation' },
        { name: 'Local Transportation', path: '/travel/transportation' },
        { name: 'Visa Information', path: '/travel/visa' },
      ],
    },
    { name: 'Students & YPs', path: '/students' },
    { name: 'Sponsorship', path: '/sponsorship' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const handleDropdownToggle = (itemName) => {
    setOpenDropdown(openDropdown === itemName ? null : itemName);
  };

  return (
    <motion.nav
      className={`navbar ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="logo-text">IPEC</span>
            <span className="logo-subtitle">2026</span>
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <ul className="nav-menu">
          {menuItems.map((item) => (
            <li key={item.name} className="nav-item">
              {item.submenu ? (
                <div
                  className="nav-link dropdown-trigger"
                  onClick={() => handleDropdownToggle(item.name)}
                  onMouseEnter={() => setOpenDropdown(item.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <span className={isActive(item.path) ? 'active' : ''}>
                    {item.name}
                  </span>
                  <ChevronDown
                    className={`dropdown-icon ${openDropdown === item.name ? 'open' : ''}`}
                  />
                  <AnimatePresence>
                    {openDropdown === item.name && (
                      <motion.ul
                        className="dropdown-menu"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.submenu.map((subItem) => (
                          <li key={subItem.name}>
                            <Link
                              to={subItem.path}
                              className={location.pathname === subItem.path ? 'active' : ''}
                            >
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to={item.path}
                  className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {menuItems.map((item) => (
              <div key={item.name} className="mobile-menu-item">
                {item.submenu ? (
                  <>
                    <button
                      className="mobile-menu-link"
                      onClick={() => handleDropdownToggle(item.name)}
                    >
                      {item.name}
                      <ChevronDown
                        className={`dropdown-icon ${openDropdown === item.name ? 'open' : ''}`}
                      />
                    </button>
                    <AnimatePresence>
                      {openDropdown === item.name && (
                        <motion.ul
                          className="mobile-dropdown"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          {item.submenu.map((subItem) => (
                            <li key={subItem.name}>
                              <Link
                                to={subItem.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={location.pathname === subItem.path ? 'active' : ''}
                              >
                                {subItem.name}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    to={item.path}
                    className={`mobile-menu-link ${isActive(item.path) ? 'active' : ''}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;
