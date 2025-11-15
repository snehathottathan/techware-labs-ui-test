/**
 * Scroll Text component
 * @author Sneha T
 */
import React, { useEffect, useRef, useState } from 'react';
import './ScrollText.scss';

// Custom Hook to manage visibility using Intersection Observer
const useScrollReveal = (options = { threshold: 0.3, rootMargin: '0px' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      // isIntersecting handles both fading in (entering) and fading out (leaving)
      setIsVisible(entry.isIntersecting); 
    }, options);

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    // Cleanup function to stop observing when the component unmounts
    return () => {
      if (elementRef.current) {
        // eslint-disable-next-line
        observer.unobserve(elementRef.current);
      }
    };
    // eslint-disable-next-line
  }, [options.threshold, options.rootMargin]);

  return [elementRef, isVisible];
};

const ScrollText = () => {
  // Use a threshold of 0.5 (50% visibility) for a clean reveal/hide
  const [textRef, isVisible] = useScrollReveal({ threshold: 0.5 }); 

  return (
    <section className="scroll-text-section">
      <p 
        ref={textRef} 
        // Add the 'is-visible' class when the text is in the viewport
        className={`scroll-text ${isVisible ? 'is-visible' : ''}`}
      >
        We build cutting-edge AI solutions that help **businesses automate processes, gain insights, and deliver smarter experiences**. Whether you're looking to streamline operations, personalize customer journeys, or leverage predictive analytics, our AI-powered tools are designed to drive growth and innovation.
      </p>
    </section>
  );
};

export default ScrollText;