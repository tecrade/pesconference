import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import './Venue.css';

const Venue = () => {
  return (
    <motion.div
      className="venue-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <MapPin className="page-icon" />
        <h2>Conference Venue</h2>
      </div>

      <div className="venue-card">
        <h3>Hyatt Regency Trivandrum</h3>
        <div className="venue-info">
          <div className="info-item">
            <MapPin className="info-icon" />
            <div>
              <strong>Address:</strong>
              <p>Veli, Trivandrum, Kerala 695021, India</p>
            </div>
          </div>
          <div className="info-item">
            <Phone className="info-icon" />
            <div>
              <strong>Phone:</strong>
              <p>+91 471 270 1234</p>
            </div>
          </div>
          <div className="info-item">
            <Mail className="info-icon" />
            <div>
              <strong>Email:</strong>
              <p>trivandrum.regency@hyatt.com</p>
            </div>
          </div>
        </div>
        <p className="venue-description">
          Located in the heart of Trivandrum, Hyatt Regency offers world-class facilities
          and amenities, making it an ideal venue for IPEC 2026. The hotel features
          state-of-the-art conference facilities, comfortable accommodations, and
          excellent dining options.
        </p>
      </div>
    </motion.div>
  );
};

export default Venue;

