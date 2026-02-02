import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface LoaderProps {
  onComplete: () => void;
}

const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const bgTextRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (containerRef.current) {
          gsap.to(containerRef.current, {
            yPercent: -100,
            duration: 0.8,
            ease: "power4.inOut",
            onComplete: onComplete
          });
        }
      }
    });

    // Animation similar to the reference site
    // Assuming "HYBRID" and "ARKS" split or just H A characters
    
    // Initial state
    gsap.set(textRef.current, { clipPath: 'inset(0 100% 0 0)' });
    
    // Animate text reveal
    tl.to(textRef.current, {
      clipPath: 'inset(0 0% 0 0)',
      duration: 1.5,
      ease: "power3.inOut"
    })
    .to(textRef.current, {
      clipPath: 'inset(0 0% 0 0)', // Stay visible for a moment
      duration: 0.5
    });

  }, [onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg"
    >
      <div className="relative overflow-hidden">
        {/* Background Ghost Text */}
        <h1 
          ref={bgTextRef}
          className="text-8xl md:text-[200px] font-bold text-text-secondary opacity-20 select-none tracking-tighter"
        >
          HA
        </h1>
        
        {/* Foreground Animated Text */}
        <h1 
          ref={textRef}
          className="absolute top-0 left-0 text-8xl md:text-[200px] font-bold text-text-main select-none tracking-tighter"
        >
          HA
        </h1>
      </div>
    </div>
  );
};

export default Loader;
