import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, BookOpen } from 'lucide-react';
import './Overview.css';

const Overview = () => {
  return (
    <motion.div
      className="overview-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2>Conference Overview</h2>
      
      <div className="overview-intro">
        <p className="lead">
          The IEEE Power and Energy Society Conference (IPEC) 2026 is a premier international
          conference that brings together researchers, engineers, practitioners, and students
          from around the world to share their latest research findings and innovations in
          power and energy systems.
        </p>
      </div>

      <div className="overview-highlights">
        <div className="highlight-card">
          <Calendar className="highlight-icon" />
          <h3>Date</h3>
          <p>February 18-21, 2026</p>
        </div>
        <div className="highlight-card">
          <MapPin className="highlight-icon" />
          <h3>Venue</h3>
          <p>Hyatt Regency Trivandrum</p>
        </div>
        <div className="highlight-card">
          <Users className="highlight-icon" />
          <h3>Participants</h3>
          <p>500+ Expected</p>
        </div>
        <div className="highlight-card">
          <BookOpen className="highlight-icon" />
          <h3>Papers</h3>
          <p>200+ Technical Papers</p>
        </div>
      </div>

      <section className="overview-section">
        <h3>Conference Objectives</h3>
        <ul className="objectives-list">
          <li>Provide a platform for researchers to present and discuss their latest research findings</li>
          <li>Foster collaboration between academia and industry in power and energy systems</li>
          <li>Promote knowledge exchange and networking opportunities</li>
          <li>Address current challenges and future trends in power engineering</li>
          <li>Encourage young researchers and students to participate in research activities</li>
        </ul>
      </section>

      <section className="overview-section">
        <h3>Conference Topics</h3>
        <div className="topics-grid">
          <div className="topic-item">Power System Planning & Operation</div>
          <div className="topic-item">Renewable Energy Integration</div>
          <div className="topic-item">Smart Grid Technologies</div>
          <div className="topic-item">Power Electronics & Drives</div>
          <div className="topic-item">Energy Storage Systems</div>
          <div className="topic-item">Power Quality & Reliability</div>
          <div className="topic-item">Electric Vehicles & Charging Infrastructure</div>
          <div className="topic-item">Microgrids & Distributed Generation</div>
          <div className="topic-item">High Voltage Engineering</div>
          <div className="topic-item">Energy Management Systems</div>
        </div>
      </section>

      <section className="overview-section">
        <h3>Why Attend IPEC 2026?</h3>
        <div className="benefits-grid">
          <div className="benefit-item">
            <h4>Networking Opportunities</h4>
            <p>Connect with leading researchers, industry professionals, and peers from around the world</p>
          </div>
          <div className="benefit-item">
            <h4>Latest Research</h4>
            <p>Learn about cutting-edge research and innovations in power and energy systems</p>
          </div>
          <div className="benefit-item">
            <h4>Industry Insights</h4>
            <p>Gain insights from industry leaders through keynote presentations and panel discussions</p>
          </div>
          <div className="benefit-item">
            <h4>Professional Development</h4>
            <p>Attend workshops and tutorials to enhance your skills and knowledge</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Overview;

