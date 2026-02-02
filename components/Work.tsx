
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../constants';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Work: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;

    if (!section || !container) return;

    // Clear any existing triggers to avoid duplication on fast reloads (HMR)
    // ScrollTrigger.getAll().forEach(t => t.kill()); // Be careful not to kill global triggers

    const ctx = gsap.context(() => {
      
      // Calculate total scroll width
      // We want to scroll until the end of the container aligns with the right side of the screen
      // or similar, but standard horizontal scroll usually scrolls until the end is visible.
      const totalScroll = container.scrollWidth - window.innerWidth;
      
      // The horizontal scroll tween
      const scrollTween = gsap.to(container, {
        x: -totalScroll,
        ease: "none", // Linear movement linked to scroll
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=3000", // Significantly increased distance for a slower, more deliberate scroll
          pin: true,
          scrub: 1.5, // High scrub value for "heavy", smooth inertia
          invalidateOnRefresh: true,
        }
      });

      // Image Parallax Effect
      // As the container moves left, we move the images slightly right within their overflow containers
      // creating a sense of depth and independent movement.
      imagesRef.current.forEach((img) => {
        if (!img) return;
        gsap.fromTo(img, 
          { xPercent: -15, scale: 1.15 }, 
          { 
            xPercent: 15, 
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "+=3000",
              scrub: 1.5,
              containerAnimation: scrollTween, // Link to the horizontal scroll
            }
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="work" 
      ref={sectionRef} 
      className="bg-bg relative h-screen w-full overflow-hidden flex flex-col justify-center"
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-bg via-transparent to-bg pointer-events-none z-10 opacity-50" />

      {/* Floating Header */}
      <div className="absolute top-12 left-6 md:left-12 z-20 mix-blend-difference pointer-events-none">
         <h2 className="text-5xl md:text-8xl font-bold text-white tracking-tighter opacity-80">
            SELECTED
         </h2>
         <h2 className="text-5xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-primary tracking-tighter ml-12 md:ml-24">
            WORKS
         </h2>
      </div>

      <div 
        ref={containerRef} 
        className="flex gap-12 md:gap-32 px-6 md:px-12 items-center h-full pt-20"
        style={{ width: 'fit-content' }} 
      >
        {/* Initial Spacer to push first item into view nicely from the right context */}
        <div className="w-[10vw] md:w-[30vw] flex-shrink-0" />

        {PROJECTS.map((project, index) => (
          <div 
            key={project.id}
            // Fix: Ref callback should not return the assigned element
            ref={(el) => { itemsRef.current[index] = el; }}
            className="group relative flex flex-col gap-6 w-[85vw] md:w-[50vw] lg:w-[40vw] flex-shrink-0"
          >
             <div className="relative aspect-[16/10] overflow-hidden rounded-xl md:rounded-3xl shadow-2xl shadow-black/50">
                <img 
                  // Fix: Ref callback should not return the assigned element
                  ref={(el) => { imagesRef.current[index] = el; }}
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                
                {/* Hover Reveal Button */}
                <div className="absolute bottom-6 right-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    <button className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg cursor-pointer">
                       <ArrowRight size={28} />
                    </button>
                </div>
             </div>

             <div className="flex flex-col gap-2 px-2 transition-opacity duration-300 opacity-70 group-hover:opacity-100">
                <div className="flex items-end justify-between border-b border-white/10 pb-4">
                   <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">{project.title}</h3>
                   <span className="text-xl md:text-2xl font-mono text-text-secondary">0{index + 1}</span>
                </div>
                <div className="flex justify-between items-start pt-2">
                   <p className="text-app-primary font-medium tracking-wide uppercase text-sm">{project.category}</p>
                   <p className="text-text-secondary text-sm max-w-[250px] text-right hidden md:block leading-relaxed">{project.description}</p>
                </div>
             </div>
          </div>
        ))}

        {/* End Spacer */}
        <div className="w-[10vw] flex-shrink-0" />
      </div>
    </section>
  );
};

export default Work;
