import React from 'react';
import IntroAnimation from './components/IntroAnimation';
  import { Gallery4 } from './components/Gallery4';
  import Showcase from './components/Showcase';
import AboutVision from './components/AboutVision';
import CoreFocus from './components/CoreFocus';
import DesignPhilosophy from './components/DesignPhilosophy';
import CollaborationCTA from './components/CollaborationCTA';
import Footer from './components/Footer';
import { StaggerTestimonials } from './components/stagger-testimonials';
import './components/styles.css';

const heroImages = [
  '/images/concept_aero_chair.png',
  '/images/concept_cabinet_office_1775576726904.png',
  '/images/concept_echo_sofa.png',
  '/images/concept_minimal_shelf_1775576745052.png',
  '/images/concept_monolith_table.png',
  '/images/concept_nova_shelf.png',
  '/images/concept_orbit_lamp.png',
  '/images/concept_vision_desk.png',
  '/images/concept_wardrobe_bed_1775576706584.png',
  '/images/hero_3d_object.png',
  '/images/hero_furniture_render_1775576689686.png',
];

function App() {
  return (
    <div className="app-container bg-white text-black min-h-screen">
      <IntroAnimation />
      
      <div className="relative w-full border-t border-gray-100 bg-white">
        <Gallery4 />
      </div>
      
      <div className="w-full py-16 px-6 md:px-12 lg:px-24 flex flex-col gap-y-24">
        <Showcase />
        <AboutVision />
        <CoreFocus />
        <DesignPhilosophy />
      </div>

      <div className="w-full">
        <StaggerTestimonials />
      </div>

      <div className="w-full py-24 px-6 md:px-12 lg:px-24">
        <CollaborationCTA />
      </div>
      
      <Footer />
    </div>
  );
}

export default App;
