import React from 'react';
import { motion } from 'framer-motion';

const AboutVision = () => {
  return (
    <section className="about-section section-spacing" id="about">
      <div className="container about-grid">
        {/* Brand Vision - Left Column */}
        <motion.div
          className="about-content glass-card"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="about-eyebrow">Brand Vision</span>
          <h2 className="about-heading">
            A brand built around concepts, visuals, and future products.
          </h2>
          <p className="about-statement">
            Simple Vision explores the intersection of <strong>premium 3D design</strong>, cinematic product storytelling, and <strong>real‑world manufacturing potential</strong>.
          </p>
        </motion.div>

        {/* Client Information - Right Column */}
        <motion.div
          className="client-info glass-card"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <div className="client-header">
            <span className="about-eyebrow">Client Overview</span>
            <h3 className="client-name">Simple Vision | Smart 3D Design</h3>
            <p className="client-handle">@simplevision_andro</p>
            <p className="client-position">Concept designer for smart furniture &amp; space solutions</p>
            <div className="client-reach-badge">37M+ Monthly Views Globally</div>
          </div>

          <div className="client-details-grid">
            <div className="client-stat-box">
              <h4 className="client-niche-title">Core Niche</h4>
              <p className="client-style">Smart furniture (transforming beds, hidden desks) &amp; space‑saving interiors.</p>
            </div>
            <div className="client-stat-box">
              <h4 className="client-niche-title">Visual Style</h4>
              <p className="client-style">Short, cinematic 3D‑render reels (1–3s) showing transformations.</p>
            </div>
            <div className="client-stat-box">
              <h4 className="client-niche-title">Audience</h4>
              <p className="client-style">Enthusiasts of compact living, small‑space design, and transformative furniture.</p>
            </div>
            <div className="client-stat-box">
              <h4 className="client-niche-title">Performance &amp; Tone</h4>
              <p className="client-style">Functional storytelling: “Magic,” “Transformation,” “From X to Y in seconds.”</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutVision;
