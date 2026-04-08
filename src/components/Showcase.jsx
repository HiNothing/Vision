import React from 'react';
import { motion } from 'framer-motion';

const concepts = [
  {
    name: "Aero Lounge Chair",
    label: "Furniture Concept",
    image: "/images/concept_aero_chair.png",
  },
  {
    name: "Monolith Table",
    label: "Interior Object",
    image: "/images/concept_monolith_table.png",
  },
  {
    name: "Nova Shelf",
    label: "Product Visualization",
    image: "/images/concept_nova_shelf.png",
  },
  {
    name: "Orbit Lamp",
    label: "3D Design Study",
    image: "/images/concept_orbit_lamp.png",
  },
  {
    name: "Echo Sofa",
    label: "Furniture Concept",
    image: "/images/concept_echo_sofa.png",
  },
  {
    name: "Vision Desk",
    label: "Product Visualization",
    image: "/images/concept_vision_desk.png",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.1,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const Showcase = () => {
  return (
    <section id="showcase" className="showcase-section section-spacing">
      <div className="container">
        <motion.div 
          className="showcase-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span className="showcase-label">Portfolio</span>
            <h2 className="showcase-title">Featured Concepts</h2>
          </div>
        </motion.div>
        
        <div className="showcase-grid">
          {concepts.map((concept, index) => (
            <motion.div 
              className="concept-card" 
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={cardVariants}
            >
              <div className="concept-image-wrapper">
                <img 
                  src={concept.image} 
                  alt={concept.name} 
                  className="concept-image"
                  loading="lazy"
                />
                <div className="concept-overlay"></div>
                <div className="concept-info">
                  <h3>{concept.name}</h3>
                  <span className="concept-label">{concept.label}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showcase;
