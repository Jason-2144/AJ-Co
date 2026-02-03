
import React, { useEffect, useState, useRef } from 'react';
import Hero from './Hero';
import { PROJECTS, SERVICES_LIST } from '../constants';
import { ViewType } from '../types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HomeViewProps {
  onNavigate?: (view: ViewType) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const cursorImageRef = useRef<HTMLDivElement>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal words animation for Philosophy
      const words = gsap.utils.toArray('.philosophy-word');
      words.forEach((word: any) => {
        gsap.from(word, {
          scrollTrigger: {
            trigger: word,
            start: "top 90%",
            toggleActions: "play none none reverse"
          },
          y: 20,
          opacity: 0,
          filter: "blur(10px)",
          duration: 0.8,
          ease: "power3.out"
        });
      });

      // Cursor image movement
      const onMouseMove = (e: MouseEvent) => {
        if (cursorImageRef.current) {
          gsap.to(cursorImageRef.current, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.4,
            ease: "power2.out",
            overwrite: true
          });
        }
      };

      window.addEventListener('mousemove', onMouseMove);

      // Return cleanup function for the event listener specifically
      return () => window.removeEventListener('mousemove', onMouseMove);
    }, containerRef); // Scope to container

    return () => ctx.revert(); // Cleanup GSAP animations
  }, []);

  return (
    <div ref={containerRef} className="w-full">
      <Hero />

      {/* Services Section (Home style: Row list) */}
      <section className="py-32 px-12 border-t border-white/5 bg-bg relative z-10">
        <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-text-secondary mb-12">Capabilities</h2>
        <div className="flex flex-col">
          {SERVICES_LIST.map((service, i) => (
            <div
              key={i}
              onClick={() => onNavigate?.('services')}
              className="group py-12 border-b border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center hover-trigger cursor-pointer transition-colors hover:text-app-primary"
            >
              <div className="flex flex-col gap-4">
                <h3 className="text-4xl md:text-7xl font-bold tracking-tighter">{service.title}</h3>
                <p className="max-w-md text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {service.description}
                </p>
              </div>
              <ArrowUpRight className="opacity-20 group-hover:opacity-100 transition-opacity" size={48} />
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy Section (Home style: Typographic reveal) */}
      <section className="py-64 px-12 bg-white text-black relative z-10">
        <div className="max-w-6xl mx-auto">
          <p className="text-4xl md:text-7xl font-black leading-[1.1] tracking-tighter text-justify uppercase">
            {"We design, develop, and market digital experiences that help businesses grow online.".split(' ').map((word, i) => (
              <span key={i} className="philosophy-word inline-block mr-4">{word}</span>
            ))}
          </p>
        </div>
      </section>

      {/* Work Section (Home style: Floating Reveal) */}
      <section className="py-32 px-12 relative overflow-hidden bg-bg z-10">
        <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-text-secondary mb-12">Featured Works</h2>

        {/* Floating cursor preview */}
        <div
          ref={cursorImageRef}
          className="fixed top-0 left-0 w-80 h-48 pointer-events-none z-50 overflow-hidden transition-opacity duration-300"
          style={{
            opacity: hoveredProject ? 1 : 0,
            transform: 'translate(40px, -50%)'
          }}
        >
          {PROJECTS.map(p => (
            <img
              key={p.id}
              src={p.image}
              className={`absolute inset-0 w-full h-full object-cover grayscale brightness-50 transition-opacity duration-300 ${hoveredProject === p.id ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>

        <div className="flex flex-col">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => onNavigate?.('work')}
              className="py-10 border-b border-white/5 flex justify-between items-center hover-trigger cursor-pointer group"
            >
              <h3 className="text-4xl md:text-8xl font-black tracking-tighter group-hover:italic group-hover:translate-x-4 transition-all duration-300">
                {project.title}
              </h3>
              <div className="text-right">
                <p className="text-xs font-bold uppercase text-app-primary">{project.category}</p>
                <p className="text-xs font-bold text-text-secondary">{project.year}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeView;
