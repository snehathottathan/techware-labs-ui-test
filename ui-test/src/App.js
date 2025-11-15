import React from 'react';
import Hero from '../src/components/Hero/Hero';
import ScrollText from '../src/components/ScrollText/ScrollText';
import BentoGrid from '../src/components/BentoGrid/BentoGrid';
import LogoMarquee from '../src/components/LogoMarquee/LogoMarquee';
import Footer from '../src/components/Footer/Footer';
// Global styles and component imports
import './styles/base.scss'; 

function App() {
  return (
    <div className="app-container">
      {/* 1. Hero Section: Title Animation, Parallax Background, CTA */}
      <Hero />
      
      {/* 2. Scroll-Revealed Text Section */}
      <ScrollText />
      
      {/* 3. Bento Grid Section: CSS Grid Layout, Hover Effects */}
      <BentoGrid />
      
      {/* 4. Logo Group Marquee Section: Infinite Scroll, Pause on Hover */}
      <LogoMarquee />
      
      {/* 5. Footer Section: Social Icons, Copyright */}
      <Footer />
    </div>
  );
}

export default App;