import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import './ImportantDates.css';

const ImportantDates = () => {
  const dates = [
    { event: 'Paper Submission Deadline', date: 'September 15, 2025', status: 'upcoming' },
    { event: 'Notification of Acceptance', date: 'November 15, 2025', status: 'upcoming' },
    { event: 'Camera-Ready Submission', date: 'December 15, 2025', status: 'upcoming' },
    { event: 'Early Bird Registration', date: 'January 15, 2026', status: 'upcoming' },
    { event: 'Conference Dates', date: 'February 18-21, 2026', status: 'conference' },
  ];

  return (
    <motion.div
      className="important-dates-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <Calendar className="page-icon" />
        <h2>Important Dates</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          Mark your calendar with these important dates for IPEC 2026. Please note that
          all deadlines are based on Indian Standard Time (IST).
        </p>
      </div>

      <section className="dates-section">
        <div className="dates-timeline">
          {dates.map((item, index) => (
            <motion.div
              key={index}
              className={`date-item ${item.status}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="date-icon">
                <Clock />
              </div>
              <div className="date-content">
                <h3>{item.event}</h3>
                <p className="date-value">{item.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="info-section">
        <h3>Important Notes</h3>
        <ul className="notes-list">
          <li>All deadlines are at 11:59 PM IST (UTC+5:30)</li>
          <li>No extensions will be granted for paper submission deadline</li>
          <li>Authors must register by the early bird deadline to avail discounted rates</li>
          <li>At least one author of each accepted paper must register and present at the conference</li>
          <li>Please check the website regularly for any updates to the schedule</li>
        </ul>
      </section>

      <section className="info-section">
        <div className="highlight-box">
          <p>
            <strong>Note:</strong> Dates are subject to change. Please check this page
            regularly for updates. All registered participants will be notified of any
            changes via email.
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default ImportantDates;

