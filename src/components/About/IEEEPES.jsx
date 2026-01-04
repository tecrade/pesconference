import { motion } from 'framer-motion';
import './IEEEPES.css';

const IEEEPES = () => {
  return (
    <motion.div
      className="ieee-pes-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2>IEEE Power & Energy Society</h2>
      
      <div className="content-section">
        <p className="lead">
          The IEEE Power & Energy Society (PES) is the world's largest forum for sharing
          the latest in technological developments in the electric power industry, for
          developing standards that guide the development and construction of equipment and
          systems, and for educating members of the industry and the general public.
        </p>
      </div>

      <section className="info-section">
        <h3>Our Mission</h3>
               <p>
          To be the leading provider of scientific and engineering information on electric
          power and energy for the betterment of society and the preferred professional
          development source for our members.
        </p>
      </section>

      <section className="info-section">
        <h3>What We Do</h3>
        <ul className="info-list">
          <li>Publish technical journals and magazines</li>
          <li>Organize conferences and workshops worldwide</li>
          <li>Develop industry standards and best practices</li>
          <li>Provide educational resources and professional development</li>
          <li>Foster collaboration between academia and industry</li>
          <li>Support student and young professional activities</li>
        </ul>
      </section>

      <section className="info-section">
        <h3>Global Reach</h3>
        <p>
          With over 40,000 members worldwide, IEEE PES is the largest organization of
          power and energy professionals. Our members come from diverse backgrounds
          including utilities, manufacturers, consultants, government agencies, and
          academic institutions.
        </p>
      </section>

      <section className="info-section">
        <h3>Technical Activities</h3>
        <div className="activities-grid">
          <div className="activity-card">
            <h4>Technical Committees</h4>
            <p>Over 20 technical committees covering all aspects of power and energy</p>
          </div>
          <div className="activity-card">
            <h4>Standards Development</h4>
            <p>Leading the development of industry standards for power systems</p>
          </div>
          <div className="activity-card">
            <h4>Publications</h4>
            <p>Premier journals and magazines in power and energy engineering</p>
          </div>
          <div className="activity-card">
            <h4>Conferences</h4>
            <p>Annual conferences and specialized technical meetings worldwide</p>
          </div>
        </div>
      </section>

      <section className="info-section">
        <h3>Learn More</h3>
        <p>
          For more information about IEEE Power & Energy Society, please visit{' '}
          <a href="https://www.ieee-pes.org" target="_blank" rel="noopener noreferrer">
            www.ieee-pes.org
          </a>
        </p>
      </section>
    </motion.div>
  );
};

export default IEEEPES;

