import React from 'react';
import { motion } from 'framer-motion';

const values = [
  {
    title: "Minimal by Intention",
    text: "Clean forms. Strong presence.",
    icon: "◈",
  },
  {
    title: "Built to Visualize",
    text: "Concepts designed to stand out digitally.",
    icon: "◇",
  },
  {
    title: "Made for the Future",
    text: "Ideas with real-world production potential.",
    icon: "△",
  }
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.15,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const DesignPhilosophy = () => {
  return (
    <section className="philosophy-section section-spacing">
      <div className="container">
        <motion.div 
          className="philosophy-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="philosophy-label">Philosophy</span>
          <h2 className="philosophy-title">Why Simple Vision</h2>
        </motion.div>

        <div className="philosophy-grid">
          {values.map((val, idx) => (
            <motion.div 
              className="philosophy-card"
              key={idx}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={cardVariants}
            >
              <div className="philosophy-icon">{val.icon}</div>
              <h4>{val.title}</h4>
              <p>{val.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignPhilosophy;
