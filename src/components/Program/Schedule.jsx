import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import './Schedule.css';

const Schedule = () => {
  const schedule = [
    {
      day: 'Day 1 - February 18, 2026',
      events: [
        { time: '09:00 - 10:00', title: 'Registration & Welcome Coffee', type: 'general' },
        { time: '10:00 - 10:30', title: 'Opening Ceremony', type: 'ceremony' },
        { time: '10:30 - 11:30', title: 'Keynote Session 1', type: 'keynote' },
        { time: '11:30 - 12:00', title: 'Coffee Break', type: 'break' },
        { time: '12:00 - 13:30', title: 'Technical Session 1', type: 'technical' },
        { time: '13:30 - 14:30', title: 'Lunch Break', type: 'break' },
        { time: '14:30 - 16:00', title: 'Technical Session 2', type: 'technical' },
        { time: '16:00 - 16:30', title: 'Coffee Break', type: 'break' },
        { time: '16:30 - 18:00', title: 'Panel Discussion 1', type: 'panel' },
        { time: '19:00 - 21:00', title: 'Welcome Reception', type: 'social' },
      ],
    },
    {
      day: 'Day 2 - February 19, 2026',
      events: [
        { time: '09:00 - 10:30', title: 'Keynote Session 2', type: 'keynote' },
        { time: '10:30 - 11:00', title: 'Coffee Break', type: 'break' },
        { time: '11:00 - 12:30', title: 'Technical Session 3', type: 'technical' },
        { time: '12:30 - 13:30', title: 'Lunch Break', type: 'break' },
        { time: '13:30 - 15:00', title: 'Tutorial Session 1', type: 'tutorial' },
        { time: '15:00 - 15:30', title: 'Coffee Break', type: 'break' },
        { time: '15:30 - 17:00', title: 'Technical Session 4', type: 'technical' },
        { time: '17:00 - 18:00', title: 'Poster Session', type: 'poster' },
      ],
    },
    {
      day: 'Day 3 - February 20, 2026',
      events: [
        { time: '09:00 - 10:30', title: 'Keynote Session 3', type: 'keynote' },
        { time: '10:30 - 11:00', title: 'Coffee Break', type: 'break' },
        { time: '11:00 - 12:30', title: 'Technical Session 5', type: 'technical' },
        { time: '12:30 - 13:30', title: 'Lunch Break', type: 'break' },
        { time: '13:30 - 15:00', title: 'Workshop Session', type: 'workshop' },
        { time: '15:00 - 15:30', title: 'Coffee Break', type: 'break' },
        { time: '15:30 - 17:00', title: 'Panel Discussion 2', type: 'panel' },
        { time: '17:00 - 18:00', title: 'Awards Ceremony', type: 'ceremony' },
      ],
    },
    {
      day: 'Day 4 - February 21, 2026',
      events: [
        { time: '09:00 - 10:30', title: 'Technical Session 6', type: 'technical' },
        { time: '10:30 - 11:00', title: 'Coffee Break', type: 'break' },
        { time: '11:00 - 12:00', title: 'Keynote Session 4', type: 'keynote' },
        { time: '12:00 - 13:00', title: 'Closing Ceremony', type: 'ceremony' },
        { time: '13:00 - 14:00', title: 'Farewell Lunch', type: 'social' },
      ],
    },
  ];

  return (
    <motion.div
      className="schedule-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <Calendar className="page-icon" />
        <h2>Program Schedule</h2>
      </div>

      <div className="content-section">
        <p className="lead">
          The detailed program schedule for IPEC 2026. All times are in Indian Standard Time (IST).
          The schedule is subject to change. Please check back for updates.
        </p>
      </div>

      <div className="schedule-container">
        {schedule.map((day, dayIndex) => (
          <motion.div
            key={dayIndex}
            className="day-schedule"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: dayIndex * 0.1 }}
          >
            <h3 className="day-title">{day.day}</h3>
            <div className="events-list">
              {day.events.map((event, eventIndex) => (
                <div key={eventIndex} className={`event-item ${event.type}`}>
                  <div className="event-time">
                    <Clock className="time-icon" />
                    <span>{event.time}</span>
                  </div>
                  <div className="event-title">{event.title}</div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <section className="info-section">
        <div className="highlight-box">
          <p>
            <strong>Note:</strong> The program schedule is tentative and subject to change.
            Registered participants will receive the final schedule via email before the conference.
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default Schedule;

