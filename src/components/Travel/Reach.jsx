import { motion } from 'framer-motion';
import { Plane, Train, Car } from 'lucide-react';
import './Reach.css';

const Reach = () => {
  return (
    <motion.div
      className="reach-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="page-header">
        <Car className="page-icon" />
        <h2>How to Reach Trivandrum</h2>
      </div>

      <div className="transport-grid">
        <div className="transport-card">
          <Plane className="transport-icon" />
          <h3>By Air</h3>
          <p>Trivandrum International Airport (TRV) is well-connected to major cities in India and abroad. The airport is approximately 6 km from the conference venue.</p>
        </div>
        <div className="transport-card">
          <Train className="transport-icon" />
          <h3>By Train</h3>
          <p>Trivandrum Central Railway Station is well-connected to all major cities in India. The station is approximately 5 km from the conference venue.</p>
        </div>
        <div className="transport-card">
          <Car className="transport-icon" />
          <h3>By Road</h3>
          <p>Trivandrum is well-connected by road. Regular bus services and taxis are available from nearby cities. The city is accessible via National Highways.</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Reach;

