/**
 * For hero part
 * @author Sneha T
 */
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Hero.scss';

const Hero = () => {
  const titleRef = useRef(null);
  const circlesRef = useRef([]);

  /**
   * 
   */
  useEffect(() => {
    // GSAP animation for the two lines of the title
    gsap.from(titleRef.current.children, {
      opacity: 0,
      y: 30,
      duration: 1.2,
      stagger: 0.2, 
      ease: 'power3.out',
      delay: 0.5,
    });
    
    // Animate the background circles sequentially on load
    gsap.fromTo(circlesRef.current, 
        { scale: 0, opacity: 0 }, 
        { scale: 1, opacity: 1, duration: 1.5, stagger: 0.1, ease: 'back.out(1.7)' }
    );
  }, []);

  // --- Parallax Effect on Mouse Move ---
  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse coordinates to a range of -1 to 1
      const x = (e.clientX / window.innerWidth - 0.5) * 2; 
      const y = (e.clientY / window.innerHeight - 0.5) * 2; 

      circlesRef.current.forEach((circle, index) => {
        // Higher depth for inner circles (lower index) = faster movement
        const depth = (circlesRef.current.length - index) * 5; 
        
        // Use GSAP for smooth movement
        gsap.to(circle, {
          x: x * depth,
          y: y * depth,
          duration: 0.8,
          ease: 'power2.out',
        });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="hero">
      {/* Background Circles Container */}
      <div className="hero__background">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`hero__circle hero__circle--${i + 1}`}
            // Use ref to collect all circle elements for GSAP/Parallax
            ref={el => circlesRef.current[i] = el}
          ></div>
        ))}
      </div>

      <div className="hero__content">
        <div ref={titleRef}>
          {/* Each line is a child for the staggered animation */}
          <h1 className="hero__title">Smarter Solutions</h1>
          <h1 className="hero__title">Powered by AI</h1>
        </div>
        <p className="hero__subtitle">
          Streamline operations, reduce costs, and scale effortlessly with our AI-driven tools.
        </p>
        <button className="hero__cta">
          Start A Project →
        </button>
      </div>
    </section>
  );
};

export default Hero;