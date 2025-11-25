import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ParallaxSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const opticRef = useRef<HTMLDivElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Optics Entrance & Scroll
      const tl = gsap.timeline({
        scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
        }
      });

      // Move the lens up faster than bg for parallax
      tl.to(opticRef.current, {
        y: -100,
        ease: 'none'
      });

      // 2. Internal Lens Mechanics (Spinning/Breathing)
      // Continuous spin for the coating reflection
      gsap.to(raysRef.current, {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: 'linear'
      });
      
      // Scale effect on scroll - simulates focusing
      gsap.fromTo(opticRef.current, 
        { scale: 0.8, opacity: 0.5 },
        { 
          scale: 1.2, 
          opacity: 1, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 60%',
            end: 'center center',
            scrub: 1
          }
        }
      );

      // 3. Text Separation (Parallax)
      const texts = textRef.current?.children;
      if (texts) {
        gsap.to(texts[0], { x: '-10%', ease: 'none', scrollTrigger: { trigger: containerRef.current, scrub: true } });
        gsap.to(texts[1], { x: '10%', ease: 'none', scrollTrigger: { trigger: containerRef.current, scrub: true } });
      }

      // 4. HUD elements entrance
      const hudItems = hudRef.current?.children;
      if (hudItems) {
          gsap.from(hudItems, {
              opacity: 0,
              y: 20,
              stagger: 0.1,
              scrollTrigger: {
                  trigger: containerRef.current,
                  start: 'top 50%',
                  end: 'center center',
                  scrub: 0.5
              }
          })
      }

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      id="design"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-black py-24"
    >
      {/* Coherent Background Noise */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay z-0"></div>
      
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-cyan-950/10 to-black z-0"></div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl h-full flex flex-col items-center justify-center">
        
        {/* Background Typography - Parallax Layer */}
        <div ref={textRef} className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 opacity-30 mix-blend-color-dodge">
             <h2 className="text-[12vw] font-bold font-syne text-gray-500 leading-none tracking-tighter mr-20 md:mr-40 select-none">PURE</h2>
             <h2 className="text-[12vw] font-bold font-syne text-transparent leading-none tracking-tighter ml-20 md:ml-40 select-none" style={{ WebkitTextStroke: '2px #333' }}>VISION</h2>
        </div>

        {/* The Lens / Optical Element - Centerpiece */}
        <div ref={opticRef} className="relative z-20 w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full flex items-center justify-center">
            {/* Outer Rim */}
            <div className="absolute inset-0 rounded-full border border-gray-800 bg-black/40 backdrop-blur-sm shadow-2xl"></div>
            
            {/* Glass Surface Reflections */}
            <div className="absolute inset-[2%] rounded-full bg-gradient-to-br from-white/5 to-transparent border border-white/5"></div>
            
            {/* Moving Light Rays / Iridescent Coating */}
            <div ref={raysRef} className="absolute inset-[5%] rounded-full opacity-40 mix-blend-overlay bg-[conic-gradient(from_0deg,transparent_0deg,#06b6d4_90deg,transparent_180deg,#8b5cf6_270deg,transparent_360deg)] filter blur-xl"></div>
            
            {/* Inner Lens Depth */}
            <div className="absolute inset-[15%] rounded-full bg-black shadow-[inset_0_0_60px_rgba(0,0,0,1)] border border-gray-900"></div>
            
            {/* Core Lens Reflection (The "Eye") */}
            <div className="absolute inset-[30%] rounded-full bg-gradient-to-tr from-cyan-900/30 to-purple-900/30 mix-blend-screen backdrop-blur-md border border-white/10 shadow-[0_0_30px_rgba(6,182,212,0.2)]"></div>
            
            {/* Center Glint */}
            <div className="w-1 h-1 bg-white rounded-full shadow-[0_0_20px_white,0_0_40px_cyan]"></div>
        </div>

        {/* Technical HUD Overlay - Integrated with the section */}
        <div ref={hudRef} className="absolute inset-0 z-30 pointer-events-none w-full h-full">
            {/* Top Left Spec */}
            <div className="absolute top-[20%] left-[10%] md:left-[20%] border-l-2 border-cyan-500/50 pl-4">
                <p className="font-mono text-[10px] text-cyan-400 tracking-[0.2em] uppercase mb-1">Optical Clarity</p>
                <p className="font-syne text-2xl text-white font-bold">99.98%</p>
            </div>
            
            {/* Bottom Right Spec */}
            <div className="absolute bottom-[20%] right-[10%] md:right-[20%] border-r-2 border-purple-500/50 pr-4 text-right">
                <p className="font-mono text-[10px] text-purple-400 tracking-[0.2em] uppercase mb-1">Field of View</p>
                <p className="font-syne text-2xl text-white font-bold">210°</p>
            </div>

             {/* Center Line Decoration */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-900/30 to-transparent -z-10"></div>
        </div>

      </div>
    </section>
  );
};

export default ParallaxSection;