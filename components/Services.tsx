

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// Fix: Import SERVICES_LIST as defined in constants.ts
import { SERVICES_LIST } from '../constants';
import { PenTool, Globe, Search, Zap, Code, BarChart } from 'lucide-react';

const icons: Record<string, any> = { PenTool, Globe, Search, Zap, Code, BarChart };

gsap.registerPlugin(ScrollTrigger);

const Services: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Staggered reveal for cards
    ScrollTrigger.batch(cardsRef.current, {
      start: "top 85%",
      onEnter: (elements) => {
        gsap.to(elements, {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out"
        });
      },
      once: true
    });
  }, []);

  return (
    <section id="services" className="relative py-32 px-6 bg-bg z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 mb-20">
           <div className="flex-1">
             <h2 className="text-4xl md:text-6xl font-extrabold mb-4">
               <span className="text-transparent bg-clip-text bg-gradient-primary">What I</span>
               <span className="text-white block">Do.</span>
             </h2>
           </div>
           <div className="flex-1">
             <p className="text-text-main text-lg md:text-xl leading-relaxed">
               I bridge the gap between technical complexity and creative vision. From concept to deployment, I build interactive digital products that perform flawlessly across all devices.
             </p>
           </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {SERVICES_LIST.map((service, index) => {
            const Icon = icons[service.iconName] || Zap;
            return (
              <div 
                key={index}
                // Fix: Ref callback should not return the assigned element
                ref={(el) => { cardsRef.current[index] = el; }}
                className="bg-[#191919] rounded-3xl p-6 md:p-12 flex flex-col md:flex-row gap-8 md:items-center transform translate-y-20 opacity-0"
              >
                 <div className="w-full md:w-1/2 aspect-video md:aspect-[4/3] lg:aspect-[16/9] overflow-hidden rounded-2xl bg-white/5 flex items-center justify-center">
                    {/* Fix: ServiceCard does not have an image property, using icon as a visual element */}
                    <div className="text-app-primary opacity-20">
                      <Icon size={120} strokeWidth={1} />
                    </div>
                 </div>
                 <div className="w-full md:w-1/2 flex flex-col gap-4">
                    <h3 className="text-3xl md:text-4xl font-bold text-white">
                      {/* Fix: title is a string, not an array of strings */}
                      {service.title}
                    </h3>
                    <p className="text-text-secondary text-base md:text-lg leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="mt-4">
                      <h4 className="text-white font-semibold mb-3">Capabilities</h4>
                      <div className="flex flex-wrap gap-2 text-text-secondary text-sm">
                         {service.tags.map((tag, i) => (
                           <span key={i} className="after:content-['/'] after:ml-2 last:after:content-['']">
                              {tag}
                           </span>
                         ))}
                      </div>
                    </div>
                 </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
