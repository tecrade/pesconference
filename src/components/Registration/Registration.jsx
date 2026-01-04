import { motion } from 'framer-motion';
import { CreditCard, Calendar, Users, Award } from 'lucide-react';
import './Registration.css';

const Registration = () => {
  const registrationTypes = [
    {
      type: 'IEEE Member',
      early: '$500',
      regular: '$600',
      description: 'For IEEE members with valid membership',
    },
    {
      type: 'Non-IEEE Member',
      early: '$650',
      regular: '$750',
      description: 'For non-IEEE members',
    },
    {
      type: 'Student',
      early: '$300',
      regular: '$350',
      description: 'For full-time students (ID required)',
    },
    {
      type: 'IEEE Student Member',
      early: '$250',
      regular: '$300',
      description: 'For IEEE student members',
    },
  ];

  return (
    <div className="registration-page">
      <div className="registration-header">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Registration
          </motion.h1>
          <motion.p
            className="page-subtitle"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Register now to secure your spot at IPEC 2026
          </motion.p>
        </div>
      </div>

      <div className="registration-content">
        <div className="container">
          <section className="info-section">
            <h2>Registration Fees</h2>
            <p className="lead">
              Early bird registration offers significant savings. Register before
              January 15, 2026 to avail discounted rates.
            </p>
            <div className="registration-table">
              <div className="table-header">
                <div>Category</div>
                <div>Early Bird (Before Jan 15)</div>
                <div>Regular (After Jan 15)</div>
              </div>
              {registrationTypes.map((item, index) => (
                <motion.div
                  key={index}
                  className="table-row"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="row-category">
                    <h4>{item.type}</h4>
                    <p>{item.description}</p>
                  </div>
                  <div className="row-price">{item.early}</div>
                  <div className="row-price">{item.regular}</div>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="info-section">
            <h2>What's Included</h2>
            <div className="included-grid">
              <div className="included-item">
                <Calendar className="included-icon" />
                <h4>Conference Access</h4>
                <p>Access to all technical sessions and presentations</p>
              </div>
              <div className="included-item">
                <Users className="included-icon" />
                <h4>Networking Events</h4>
                <p>Welcome reception, coffee breaks, and networking sessions</p>
              </div>
              <div className="included-item">
                <Award className="included-icon" />
                <h4>Conference Materials</h4>
                <p>Conference proceedings, bag, and other materials</p>
              </div>
              <div className="included-item">
                <CreditCard className="included-icon" />
                <h4>Meals</h4>
                <p>Lunch and refreshments during conference days</p>
              </div>
            </div>
          </section>

          <section className="info-section">
            <h2>Registration Process</h2>
            <ol className="process-list">
              <li>Complete the online registration form</li>
              <li>Select your registration category</li>
              <li>Make payment through the secure payment gateway</li>
              <li>Receive confirmation email with registration details</li>
              <li>Present registration confirmation at the venue</li>
            </ol>
          </section>

          <section className="cta-section">
            <motion.div
              className="cta-content"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h2>Ready to Register?</h2>
              <p>Registration will open soon. Please check back for the registration link.</p>
              <motion.button
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled
              >
                Registration Coming Soon
              </motion.button>
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Registration;
