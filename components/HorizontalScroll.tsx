import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURES } from '../constants';

gsap.registerPlugin(ScrollTrigger);

const HorizontalScroll: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeFeature, setActiveFeature] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const trigger = triggerRef.current;
      const progressBar = progressBarRef.current;

      if (!section || !trigger) return;

      const totalWidth = section.scrollWidth - window.innerWidth;
      
      // Main Horizontal Scroll
      const scrollTween = gsap.to(section, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: trigger,
          start: 'top top',
          end: `+=${totalWidth + 500}`, 
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            // Update active feature based on progress roughly
            const index = Math.round(self.progress * (FEATURES.length));
            setActiveFeature(Math.min(index, FEATURES.length - 1));
          }
        },
      });

      // Progress Bar Animation linked to the same trigger
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: trigger,
          start: 'top top',
          end: `+=${totalWidth + 500}`,
          scrub: 1,
        }
      });

      // Parallax effect for images INSIDE the cards
      // This makes the images move slightly opposite to the scroll direction to create depth
      const images = gsap.utils.toArray('.feature-image');
      images.forEach((img: any) => {
        gsap.to(img, {
            x: '20%', // Move right as container moves left
            ease: 'none',
            scrollTrigger: {
                trigger: trigger,
                start: 'top top',
                end: `+=${totalWidth + 500}`,
                scrub: 1,
            }
        });
      });

    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="features" 
      ref={triggerRef} 
      className="relative h-screen overflow-hidden bg-black"
    >
      {/* Background Element - Stars/Noise moving slightly */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      <div 
        ref={sectionRef} 
        className="flex h-full items-center pl-[10vw]"
        style={{ width: 'fit-content' }}
      >
        <div className="flex-shrink-0 w-[40vw] mr-20">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight font-syne">
            ENGINEERED <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-500">
                FOR THE FUTURE
            </span>
          </h2>
          <p className="text-gray-400 max-w-md text-lg">
            Experience the next generation of sensory immersion.
          </p>
          <div className="mt-8 flex items-center gap-4 text-sm font-mono text-cyan-400">
             <span>SCROLL TO EXPLORE</span>
             <div className="w-12 h-[1px] bg-cyan-400"></div>
          </div>
        </div>

        {FEATURES.map((feature, index) => (
          <div 
            key={feature.id}
            className={`flex-shrink-0 w-[80vw] md:w-[60vw] h-[70vh] mr-12 bg-[#0f0f0f] border rounded-2xl overflow-hidden relative group interactive transition-all duration-500 ${index === activeFeature ? 'border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.15)]' : 'border-white/10 opacity-50 scale-95'}`}
          >
            <div className="absolute inset-0 z-10 p-12 flex flex-col justify-end bg-gradient-to-t from-black via-black/50 to-transparent">
              <span className="text-cyan-400 text-sm font-mono mb-4">0{index + 1} / 0{FEATURES.length}</span>
              <h3 className="text-4xl md:text-5xl font-bold mb-4 font-syne">{feature.title}</h3>
              <p className="text-gray-300 max-w-lg">{feature.description}</p>
            </div>
            
            {/* Image Wrapper for scaling */}
            <div className="absolute inset-0 overflow-hidden">
                <img 
                src={feature.image} 
                alt={feature.title} 
                className="feature-image w-[120%] h-full object-cover object-center absolute -left-[10%]" 
                />
            </div>
          </div>
        ))}

        <div className="flex-shrink-0 w-[40vw] flex flex-col items-center justify-center pl-20 pr-[10vw]">
            <h3 className="text-4xl text-white font-syne mb-6 text-center">
                READY FOR <br/> IMMERSION?
            </h3>
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center animate-pulse">
                <span className="block w-2 h-2 bg-white rounded-full"></span>
            </div>
        </div>
      </div>

      {/* Custom Progress Bar */}
      <div className="absolute bottom-12 left-10 right-10 h-[1px] bg-gray-800 z-50">
        <div 
            ref={progressBarRef}
            className="h-full bg-cyan-500 w-full origin-left transform scale-x-0"
        ></div>
        <div className="absolute right-0 top-4 text-xs font-mono text-gray-500">
            {activeFeature + 1} / {FEATURES.length}
        </div>
      </div>
    </section>
  );
};

export default HorizontalScroll;