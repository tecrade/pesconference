import { motion } from 'framer-motion';
import { User, Award } from 'lucide-react';
import './KeynoteSpeakers.css';

const KeynoteSpeakers = () => {
  const speakers = [
    {
      name: 'Dr. [Name]',
      affiliation: '[Institution]',
      country: '[Country]',
      bio: 'Distinguished expert in power systems with over 20 years of experience...',
    },
    {
      name: 'Dr. [Name]',
      affiliation: '[Institution]',
      country: '[Country]',
      bio: 'Renowned researcher in renewable energy integration and smart grids...',
    },
    {
      name: 'Dr. [Name]',
      affiliation: '[Institution]',
      country: '[Country]',
      bio: 'Leading authority on power electronics and energy storage systems...',
    },
  ];

  return (
    <motion.div
      className="keynote-speakers-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <Award className="page-icon" />
        <h2>Keynote Speakers</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          We are honored to host distinguished keynote speakers who will share their
          insights and expertise on the latest developments in power and energy systems.
        </p>
      </div>

      <div className="speakers-grid">
        {speakers.map((speaker, index) => (
          <motion.div
            key={index}
            className="speaker-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="speaker-avatar">
              <User />
            </div>
            <h3>{speaker.name}</h3>
            <p className="speaker-affiliation">{speaker.affiliation}</p>
            <p className="speaker-country">{speaker.country}</p>
            <p className="speaker-bio">{speaker.bio}</p>
          </motion.div>
        ))}
      </div>

      <section className="info-section">
        <div className="highlight-box">
          <p>
            <strong>Note:</strong> Keynote speaker information will be updated as
            confirmations are received. Please check back for the complete list of
            keynote speakers.
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default KeynoteSpeakers;

