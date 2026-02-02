import React, { useEffect, useRef } from 'react';
import { PROJECTS } from '../constants';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const WorkView: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = gsap.utils.toArray('.work-card');
    
    // Pinned Deck Logic
    cards.forEach((card: any, i) => {
      const isLast = i === cards.length - 1;
      
      if (!isLast) {
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          pin: true,
          pinSpacing: false,
          scrub: true,
          onUpdate: (self) => {
            // Scale down and blur as the next one slides over
            gsap.to(card, {
              scale: 1 - (self.progress * 0.1),
              filter: `blur(${self.progress * 10}px)`,
              opacity: 1 - self.progress,
              duration: 0.1
            });
          }
        });
      }
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <div ref={containerRef} className="bg-bg">
      <div className="fixed top-32 left-12 z-10 pointer-events-none">
        <h1 className="text-xs font-bold uppercase tracking-[0.5em] text-app-primary">Featured Projects</h1>
      </div>

      <div className="flex flex-col">
        {PROJECTS.map((project, i) => (
          <div 
            key={project.id} 
            className="work-card w-full h-screen flex items-center justify-center p-8 md:p-24 overflow-hidden bg-bg"
          >
            <div className="relative w-full h-full rounded-[40px] overflow-hidden group">
              <img 
                src={project.image} 
                alt={project.title} 
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-12 left-12 right-12 flex flex-col md:flex-row justify-between items-end gap-6">
                <div className="max-w-xl">
                  <span className="text-app-primary font-bold text-sm uppercase tracking-widest">{project.category}</span>
                  <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter mt-2">{project.title}</h2>
                  <p className="text-text-secondary text-lg mt-4 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <a href={project.link} target="_blank" className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-black hover:scale-110 transition-transform">
                  <ArrowUpRight size={40} />
                </a>
              </div>

              {/* Tab Indicator as described */}
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 hidden md:flex">
                {PROJECTS.map((_, idx) => (
                  <div key={idx} className={`w-8 h-1 rounded-full ${idx === i ? 'bg-app-primary' : 'bg-white/20'}`} />
                ))}
                <span className="text-[10px] font-bold text-white/50 ml-2">0{i+1} / 0{PROJECTS.length}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer spacer to show last project completely */}
      <div className="h-screen pointer-events-none" />
    </div>
  );
};

export default WorkView;