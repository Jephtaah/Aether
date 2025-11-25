import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
      });
      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: 'power2.out'
      });
    };

    const handleHover = () => {
      gsap.to([cursor, follower], { scale: 1.5, opacity: 0.5, ease: 'power2.out' });
    };

    const handleUnhover = () => {
      gsap.to([cursor, follower], { scale: 1, opacity: 1, ease: 'power2.out' });
    };

    window.addEventListener('mousemove', moveCursor);
    
    // Add hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .interactive');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleHover);
      el.addEventListener('mouseleave', handleUnhover);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleHover);
        el.removeEventListener('mouseleave', handleUnhover);
      });
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef} 
        className="cursor-follower fixed top-0 left-0 w-3 h-3 bg-white rounded-full z-[100] pointer-events-none mix-blend-difference -translate-x-1/2 -translate-y-1/2"
      />
      <div 
        ref={followerRef} 
        className="cursor-follower fixed top-0 left-0 w-8 h-8 border border-white rounded-full z-[99] pointer-events-none mix-blend-difference -translate-x-1/2 -translate-y-1/2"
      />
    </>
  );
};

export default CustomCursor;