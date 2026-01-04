import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import BackgroundMesh from '../BackgroundMesh/BackgroundMesh';
import {
  Calendar,
  MapPin,
  ArrowRight,
  Users,
  BookOpen,
  Award,
  Info,
  Megaphone,
  CalendarRange,
} from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroRef = useRef(null);
  const floatingElementsRef = useRef([]);
  const parallaxRef = useRef(null);

  useEffect(() => {
    // Parallax effect for hero section
    const parallaxElements = parallaxRef.current?.querySelectorAll('.parallax-layer');
    
    parallaxElements?.forEach((element, index) => {
      gsap.to(element, {
        y: index % 2 === 0 ? -100 : 100,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    // Floating background elements animation
    floatingElementsRef.current.forEach((el, index) => {
      if (el) {
        gsap.to(el, {
          y: `+=${(index % 2 === 0 ? 1 : -1) * 50}`,
          x: `+=${(index % 3 === 0 ? 1 : -1) * 30}`,
          rotation: (index % 2 === 0 ? 1 : -1) * 15,
          duration: 3 + index * 0.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const addToFloatingRefs = (el) => {
    if (el && !floatingElementsRef.current.includes(el)) {
      floatingElementsRef.current.push(el);
    }
  };

  const stats = [
    { icon: Users, label: 'Expected Participants', value: '500+' },
    { icon: BookOpen, label: 'Technical Papers', value: '200+' },
    { icon: Award, label: 'Keynote Speakers', value: '10+' },
  ];

  return (
    <div className="home-page">
      {/* Floating Background Elements */}
      <div className="floating-elements">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            ref={addToFloatingRefs}
            className="floating-shape"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.5}s`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.1, scale: 1 }}
            transition={{ duration: 1, delay: i * 0.2 }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section ref={heroRef} className="hero-section">
        <div ref={parallaxRef} className="hero-content">
          <motion.div
            className="parallax-layer hero-text"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
             <BackgroundMesh />
            <motion.span
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              IEEE International Conference
            </motion.span>
            <h1 className="hero-title">
              IPEC 2026
              <span className="hero-subtitle">
                IEEE Power and Energy Society Conference
              </span>
            </h1>
            <div className="hero-info">
              <motion.div
                className="info-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Calendar className="info-icon" />
                <span>February 18-21, 2026</span>
              </motion.div>
              <motion.div
                className="info-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <MapPin className="info-icon" />
                <span>Hyatt Regency Trivandrum</span>
              </motion.div>
            </div>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Link to="/registration">
                <motion.button
                  className="btn-primary"
                  whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0, 169, 255, 0.3)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  Register Now
                  <ArrowRight className="btn-icon" />
                </motion.button>
              </Link>
              <Link to="/authors/call-for-papers">
                <motion.button
                  className="btn-secondary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Submit Paper
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
        <div className="hero-gradient"></div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="stat-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <stat.icon className="stat-icon" />
                <h3 className="stat-value">{stat.value}</h3>
                <p className="stat-label">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conference Information Grid */}
      <section className="info-grid-section">
        <div className="container">
          <div className="info-grid">
            {/* Important Information */}
            <motion.article
              className="info-card important-info"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)' }}
            >
              <header className="info-card-header">
                <span className="info-card-icon important">
                  <Info />
                </span>
                <div>
                  <h3>Important Information</h3>
                  <p className="info-card-subtitle">
                    Key details for authors and delegates
                  </p>
                </div>
              </header>
              <ul className="info-list">
                <li>All accepted papers must be presented on-site at the venue.</li>
                <li>At least one author must register at the full registration rate.</li>
                <li>
                  Tutorials, workshops, and panel discussions have limited seating and
                  require prior registration.
                </li>
                <li>
                  Please review the{' '}
                  <Link to="/authors/guidelines">paper submission guidelines</Link> and{' '}
                  <Link to="/authors/important-dates">important dates</Link>.
                </li>
              </ul>
            </motion.article>

            {/* Announcements */}
            <motion.aside
              className="info-card announcements"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <header className="info-card-header">
                <span className="info-card-icon announcements-icon">
                  <Megaphone />
                </span>
                <div>
                  <h3>Announcements</h3>
                  <p className="info-card-subtitle">
                    Latest updates and conference highlights
                  </p>
                </div>
              </header>

              <div className="announcements-list">
                <article className="announcement-item">
                  <div className="announcement-content">
                    <h4>Call for Posters</h4>
                    <p>
                      A dedicated poster session will showcase emerging research and
                      student projects in power and energy systems.
                    </p>
                  </div>
                  <div className="announcement-posters">
                    <div className="poster-thumb" />
                    <div className="poster-thumb" />
                    <div className="poster-thumb" />
                  </div>
                </article>

                <article className="announcement-item">
                  <div className="announcement-content">
                    <h4>Industry Panel on Grid Modernization</h4>
                    <p>
                      Leaders from utilities and manufacturers will discuss real-world
                      deployments of smart grid technologies.
                    </p>
                  </div>
                </article>

                <article className="announcement-item">
                  <div className="announcement-content">
                    <h4>Student &amp; YP Engagement</h4>
                    <p>
                      Special sessions, mentoring circles, and networking events are
                      planned for students and young professionals.
                    </p>
                  </div>
                </article>
              </div>
            </motion.aside>

            {/* Important Dates (summary) */}
            <motion.section
              className="info-card important-dates"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)' }}
            >
              <header className="info-card-header">
                <span className="info-card-icon dates">
                  <CalendarRange />
                </span>
                <div>
                  <h3>Important Dates</h3>
                  <p className="info-card-subtitle">
                    Key deadlines at a glance (IST)
                  </p>
                </div>
              </header>
              <ul className="dates-list">
                <li>
                  <span className="date-label">Paper Submission Deadline</span>
                  <span className="date-value">September 15, 2025</span>
                </li>
                <li>
                  <span className="date-label">Notification of Acceptance</span>
                  <span className="date-value">November 15, 2025</span>
                </li>
                <li>
                  <span className="date-label">Camera-Ready Submission</span>
                  <span className="date-value">December 15, 2025</span>
                </li>
                <li>
                  <span className="date-label">Early Bird Registration</span>
                  <span className="date-value">January 15, 2026</span>
                </li>
              </ul>
              <div className="dates-link">
                <Link to="/authors/important-dates">View full timeline</Link>
              </div>
            </motion.section>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="about-preview-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>About IPEC 2026</h2>
            <p className="section-subtitle">
              Join us for the premier IEEE Power and Energy Society Conference
            </p>
          </motion.div>
          <motion.div
            className="about-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p>
              IPEC 2026 brings together researchers, engineers, practitioners, and students
              from around the world to share their latest research findings and innovations
              in power and energy systems. The conference will feature keynote presentations,
              technical sessions, workshops, and panel discussions covering the latest
              developments in power engineering, renewable energy, smart grids, and more.
            </p>
            <Link to="/about/overview">
              <motion.button
                className="btn-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
                <ArrowRight className="btn-icon" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Ready to Join Us?</h2>
            <p>Don't miss this opportunity to be part of the premier power and energy conference</p>
            <div className="cta-buttons">
              <Link to="/registration">
                <motion.button
                  className="btn-primary"
                  whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0, 169, 255, 0.3)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  Register Now
                </motion.button>
              </Link>
              <Link to="/authors/call-for-papers">
                <motion.button
                  className="btn-secondary-white"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Submit Your Paper
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
