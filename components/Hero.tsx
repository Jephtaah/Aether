import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const subTextRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Entrance Timeline (One-time)
      const entranceTl = gsap.timeline();

      entranceTl.from(textRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out',
        skewY: 7,
      })
      .from(subTextRef.current, {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      }, '-=1')
      .from(imageRef.current, {
        scale: 1.5,
        opacity: 0,
        duration: 2,
        ease: 'expo.out'
      }, '-=1.5')
      .from(scrollIndicatorRef.current, {
        opacity: 0,
        y: -20,
        duration: 1,
        delay: 0.5
      }, '-=1');

      // 2. Scroll Interaction Timeline (Reversible)
      // We use a separate ScrollTrigger to handle the exit/re-entry of the text
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '40% top', // Finish fading out by 40% scroll
          scrub: true,
          // markers: true, // Uncomment for debugging
        }
      });

      scrollTl
        .to([textRef.current, subTextRef.current], {
          y: -100,
          opacity: 0,
          ease: 'power1.inOut' // Smoother fade
        })
        .to(scrollIndicatorRef.current, {
          opacity: 0,
          duration: 0.5
        }, '<'); // Run at start of timeline

      // 3. Parallax for Hero Image (Separated for different speed)
      gsap.to(imageRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      id="hero"
      className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black -z-20" />
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 -z-10 mix-blend-overlay"></div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        <h1 
          ref={textRef}
          className="text-6xl md:text-9xl font-bold leading-none tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500"
        >
          BEYOND
          <br />
          REALITY
        </h1>
        <p 
          ref={subTextRef}
          className="text-gray-400 text-lg md:text-xl uppercase tracking-[0.2em] max-w-2xl mx-auto"
        >
          The next evolution of spatial computing
        </p>
      </div>

      <div 
        ref={imageRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] opacity-30 -z-10 pointer-events-none"
      >
         <div className="w-full h-full bg-cyan-500 rounded-full blur-[120px] mix-blend-screen opacity-20 animate-pulse"></div>
      </div>
      
      {/* Scroll Indicator */}
      <div 
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;