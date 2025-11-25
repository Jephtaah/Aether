import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SPECS } from '../constants';

gsap.registerPlugin(ScrollTrigger);

const Specs: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger in rows
      gsap.from(rowsRef.current, {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = (index: number) => {
    const row = rowsRef.current[index];
    if (row) {
      gsap.to(row, {
        x: 20,
        backgroundColor: 'rgba(255,255,255,0.05)',
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  };

  const handleMouseLeave = (index: number) => {
    const row = rowsRef.current[index];
    if (row) {
      gsap.to(row, {
        x: 0,
        backgroundColor: 'transparent',
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  };

  return (
    <section 
      id="specs" 
      ref={containerRef}
      className="py-32 px-6 md:px-20 bg-black min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      {/* Background Noise for coherence */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>

      <div className="max-w-4xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 text-white text-center font-syne">
          TECHNICAL SPECIFICATIONS
        </h2>

        <div className="flex flex-col border-t border-gray-800">
          {SPECS.map((spec, index) => (
            <div
              key={spec.label}
              ref={(el) => { rowsRef.current[index] = el; }}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={() => handleMouseLeave(index)}
              className="flex flex-col md:flex-row justify-between items-baseline py-8 border-b border-gray-800 cursor-pointer interactive group"
            >
              <h3 className="text-xl md:text-2xl font-bold text-gray-500 group-hover:text-white transition-colors duration-300">
                {spec.label}
              </h3>
              <div className="flex flex-col md:items-end mt-2 md:mt-0">
                <span className="text-2xl md:text-3xl font-mono text-cyan-400">
                  {spec.value}
                </span>
                <span className="text-sm text-gray-600 font-mono mt-1">
                  {spec.detail}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <button className="relative group px-12 py-4 bg-white text-black font-bold uppercase tracking-widest overflow-hidden interactive">
             <span className="relative z-10 group-hover:text-white transition-colors duration-300">Reserve Yours</span>
             <div className="absolute inset-0 bg-black transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Specs;