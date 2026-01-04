import { motion } from 'framer-motion';
import './AdvisoryCommittee.css';

const AdvisoryCommittee = () => {
  const advisoryMembers = [
    { name: 'Dr. [Name]', affiliation: '[Institution]', country: '[Country]' },
    { name: 'Dr. [Name]', affiliation: '[Institution]', country: '[Country]' },
    { name: 'Dr. [Name]', affiliation: '[Institution]', country: '[Country]' },
    { name: 'Dr. [Name]', affiliation: '[Institution]', country: '[Country]' },
    { name: 'Dr. [Name]', affiliation: '[Institution]', country: '[Country]' },
    { name: 'Dr. [Name]', affiliation: '[Institution]', country: '[Country]' },
  ];

  return (
    <motion.div
      className="advisory-committee-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2>Advisory Committee</h2>
      
      <div className="content-section">
        <p className="lead">
          The Advisory Committee of IPEC 2026 consists of distinguished experts and
          leaders in the field of power and energy systems. Their guidance and
          expertise are invaluable in shaping the conference program and ensuring
          its success.
        </p>
      </div>

      <section className="committee-section">
        <h3>Advisory Committee Members</h3>
        <div className="committee-grid">
          {advisoryMembers.map((member, index) => (
            <motion.div
              key={index}
              className="member-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="member-name">{member.name}</div>
              <div className="member-affiliation">{member.affiliation}</div>
              <div className="member-country">{member.country}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="info-section">
        <h3>Role of the Advisory Committee</h3>
        <p>
          The Advisory Committee provides strategic guidance and oversight for IPEC 2026.
          Their responsibilities include:
        </p>
        <ul className="info-list">
          <li>Providing strategic direction for the conference</li>
          <li>Reviewing and approving the technical program</li>
          <li>Ensuring high quality and relevance of conference content</li>
          <li>Providing guidance on industry trends and emerging topics</li>
          <li>Supporting conference promotion and outreach</li>
          <li>Facilitating international collaboration and participation</li>
        </ul>
      </section>

      <section className="info-section">
        <p className="note">
          <strong>Note:</strong> Advisory committee member information will be updated
          as the conference organization progresses. Please check back for the complete
          list of advisory committee members.
        </p>
      </section>
    </motion.div>
  );
};

export default AdvisoryCommittee;

