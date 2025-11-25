import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import HorizontalScroll from './components/HorizontalScroll';
import ParallaxSection from './components/ParallaxSection';
import Specs from './components/Specs';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

// Register standard GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  
  // Smooth scroll helper for entire page if we wanted to implement lenis or similar
  // For now, we stick to native scroll with GSAP triggers
  useEffect(() => {
    // Force scroll to top on refresh
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-black text-white selection:bg-cyan-500 selection:text-black">
      <CustomCursor />
      <Navigation />
      
      <main>
        <Hero />
        <HorizontalScroll />
        <ParallaxSection />
        <Specs />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;