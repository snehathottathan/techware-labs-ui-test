/**
 * Logo component
 * @author Sneha T
 */

import React, { useState } from 'react';
import './LogoMarquee.scss'

const logoItems = [
  'Logoipsum', 'Logoipsum', 'Logoipsum', 'Logoipsum', 
  'Logoipsum', 'Logoipsum', 'Logoipsum', 'Logoipsum'
];

// Duplicated list is essential for the infinite, seamless CSS keyframe loop
const duplicatedLogos = [...logoItems, ...logoItems]; 

const LogoMarquee = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="marquee-section">
      <div 
        className={`marquee-container ${isPaused ? 'is-paused' : ''}`}
        // Pause the animation when the mouse enters
        onMouseEnter={() => setIsPaused(true)}
        // Resume the animation when the mouse leaves
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="marquee-content">
          {duplicatedLogos.map((logo, index) => (
            <div key={index} className="marquee-logo">
              <p>{logo}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;