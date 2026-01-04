import { motion } from 'framer-motion';
import './OrganizingCommittee.css';

const OrganizingCommittee = () => {
  const committeeMembers = [
    { role: 'General Chair', name: 'Dr. [Name]', affiliation: '[Institution]' },
    { role: 'General Co-Chair', name: 'Dr. [Name]', affiliation: '[Institution]' },
    { role: 'Technical Program Chair', name: 'Dr. [Name]', affiliation: '[Institution]' },
    { role: 'Technical Program Co-Chair', name: 'Dr. [Name]', affiliation: '[Institution]' },
    { role: 'Finance Chair', name: 'Dr. [Name]', affiliation: '[Institution]' },
    { role: 'Publication Chair', name: 'Dr. [Name]', affiliation: '[Institution]' },
    { role: 'Publicity Chair', name: 'Dr. [Name]', affiliation: '[Institution]' },
    { role: 'Registration Chair', name: 'Dr. [Name]', affiliation: '[Institution]' },
  ];

  return (
    <motion.div
      className="organizing-committee-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2>Organizing Committee</h2>
      
      <div className="content-section">
        <p className="lead">
          The Organizing Committee of IPEC 2026 consists of dedicated professionals
          from academia and industry who are committed to making this conference a
          success. We are grateful for their contributions and leadership.
        </p>
      </div>

      <section className="committee-section">
        <h3>Committee Members</h3>
        <div className="committee-grid">
          {committeeMembers.map((member, index) => (
            <motion.div
              key={index}
              className="member-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="member-role">{member.role}</div>
              <div className="member-name">{member.name}</div>
              <div className="member-affiliation">{member.affiliation}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="info-section">
        <h3>Responsibilities</h3>
        <p>
          The Organizing Committee is responsible for the overall planning, coordination,
          and execution of IPEC 2026. This includes:
        </p>
        <ul className="info-list">
          <li>Conference planning and logistics</li>
          <li>Technical program organization</li>
          <li>Financial management</li>
          <li>Publication and proceedings</li>
          <li>Publicity and marketing</li>
          <li>Registration and attendee services</li>
          <li>Venue and accommodation arrangements</li>
        </ul>
      </section>

      <section className="info-section">
        <p className="note">
          <strong>Note:</strong> Committee member information will be updated as the
          conference organization progresses. Please check back for the complete list
          of organizing committee members.
        </p>
      </section>
    </motion.div>
  );
};

export default OrganizingCommittee;

