import React from 'react';
import { motion } from 'framer-motion';

const CollaborationCTA = () => {
  return (
    <section id="collaborate" className="cta-section section-spacing">
      <div className="container">
        <motion.div 
          className="cta-wrapper"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span 
            className="cta-eyebrow"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Let's Create Together
          </motion.span>

          <motion.h2 
            className="cta-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Bring the concept<br />to life.
          </motion.h2>

          <motion.p 
            className="cta-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Open to creative collaborations, visual campaigns, and future product development partnerships.
          </motion.p>

          <motion.a 
            href="mailto:hello@simplevision.com" 
            className="btn btn-primary cta-btn"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Work With Simple Vision
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default CollaborationCTA;
