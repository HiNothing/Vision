import React from 'react';
import { motion } from 'framer-motion';

const FocusCard = ({ number, title, text, delay }) => (
  <motion.div 
    className="focus-card"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    <div className="focus-number">{number}</div>
    <div className="focus-content">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  </motion.div>
);

const CoreFocus = () => {
  return (
    <section className="core-focus-section section-spacing">
      <div className="container">
        <motion.div 
          className="core-focus-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="core-focus-label">What We Do</span>
          <h2 className="core-focus-title">Core Focus Areas</h2>
        </motion.div>

        <div className="focus-grid">
          <FocusCard 
            number="01"
            title="3D Design & Promotion"
            text="High-end concept visuals, cinematic product presentations, and creative storytelling designed to elevate modern brands."
            delay={0.1}
          />
          <FocusCard 
            number="02"
            title="Manufacturing Partnerships"
            text="Exploring opportunities to transform digital concepts into physical products through future-facing collaboration."
            delay={0.25}
          />
        </div>
      </div>
    </section>
  );
};

export default CoreFocus;
