import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out"
      });
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.hover-trigger') || target.tagName === 'A' || target.tagName === 'BUTTON') {
        gsap.to(cursor, { scale: 3, filter: 'blur(2px)', duration: 0.3 });
      } else {
        gsap.to(cursor, { scale: 1, filter: 'blur(0px)', duration: 0.3 });
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleHover);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleHover);
    };
  }, []);

  return (
    <div 
      ref={cursorRef}
      className="fixed top-0 left-0 w-6 h-6 bg-white rounded-full z-[9999] pointer-events-none mix-blend-difference hidden md:block"
      style={{ transform: 'translate(-50%, -50%)' }}
    />
  );
};

export default CustomCursor;