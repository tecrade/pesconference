import { motion } from 'framer-motion';
import { DollarSign, Award, Users, Mail } from 'lucide-react';
import './Sponsorship.css';

const Sponsorship = () => {
  const packages = [
    {
      tier: 'Platinum',
      amount: '$10,000+',
      benefits: [
        'Logo on conference website and proceedings',
        'Exhibition booth (premium location)',
        'Complimentary registrations (5)',
        'Recognition in opening ceremony',
        'Advertisement in conference materials',
      ],
    },
    {
      tier: 'Gold',
      amount: '$5,000 - $9,999',
      benefits: [
        'Logo on conference website',
        'Exhibition booth',
        'Complimentary registrations (3)',
        'Recognition in conference materials',
      ],
    },
    {
      tier: 'Silver',
      amount: '$2,500 - $4,999',
      benefits: [
        'Logo on conference website',
        'Exhibition booth',
        'Complimentary registrations (2)',
      ],
    },
  ];

  return (
    <div className="sponsorship-page">
      <div className="sponsorship-header">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Sponsorship Opportunities
          </motion.h1>
          <motion.p
            className="page-subtitle"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Partner with us to make IPEC 2026 a success
          </motion.p>
        </div>
      </div>

      <div className="sponsorship-content">
        <div className="container">
          <section className="info-section">
            <h2>Why Sponsor IPEC 2026?</h2>
            <div className="benefits-grid">
              <div className="benefit-card">
                <Users className="benefit-icon" />
                <h3>Reach</h3>
                <p>Connect with 500+ power and energy professionals</p>
              </div>
              <div className="benefit-card">
                <Award className="benefit-icon" />
                <h3>Brand Visibility</h3>
                <p>Showcase your products and services to a targeted audience</p>
              </div>
              <div className="benefit-card">
                <Mail className="benefit-icon" />
                <h3>Networking</h3>
                <p>Build relationships with key decision makers</p>
              </div>
            </div>
          </section>

          <section className="info-section">
            <h2>Sponsorship Packages</h2>
            <div className="packages-grid">
              {packages.map((pkg, index) => (
                <motion.div
                  key={index}
                  className="package-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="package-header">
                    <h3>{pkg.tier}</h3>
                    <p className="package-amount">{pkg.amount}</p>
                  </div>
                  <ul className="package-benefits">
                    {pkg.benefits.map((benefit, i) => (
                      <li key={i}>{benefit}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="info-section">
            <h2>Contact Us</h2>
            <p>
              For more information about sponsorship opportunities, please contact the
              sponsorship committee through the{' '}
              <a href="/contact">Contact</a> page.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Sponsorship;
