import React, { useEffect } from 'react';
import { SERVICES_LIST } from '../constants';
import gsap from 'gsap';
import { PenTool, Globe, Search, Zap, Code, BarChart } from 'lucide-react';

const icons: Record<string, any> = { PenTool, Globe, Search, Zap, Code, BarChart };

const ServicesView: React.FC = () => {
  useEffect(() => {
    // Using gsap.context for proper React cleanup and scoping
    const ctx = gsap.context(() => {
      // Force initial state then animate to final state
      gsap.fromTo('.service-card',
        {
          y: 100,
          opacity: 0,
          visibility: 'visible' // Ensure it's not hidden by global styles
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 1,
          ease: 'power4.out',
          clearProps: 'opacity,transform,visibility' // Clean up inline styles after animation
        }
      );
    });

    return () => ctx.revert();
  }, []);

  // Simulating 6 detailed cards as described
  const extendedServices = [
    ...SERVICES_LIST,
    {
      title: 'Full Stack Dev',
      description: 'Production-ready codebases built on the latest React and Node technologies.',
      iconName: 'Code',
      tags: ['Next.js', 'Typescript', 'AWS']
    },
    {
      title: 'Motion Design',
      description: 'Fluid interfaces that respond to user intent with cinematic precision.',
      iconName: 'Zap',
      tags: ['GSAP', 'Framer', 'Three.js']
    },
    {
      title: 'Analytics',
      description: 'Data-driven insights that inform our systems-first approach.',
      iconName: 'BarChart',
      tags: ['Tracking', 'Funnels', 'Reporting']
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-6xl md:text-[10vw] font-black tracking-tighter mb-20 leading-[0.9]">
          FULL SPECTRUM<br /><span className="text-app-primary">CAPABILITIES.</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {extendedServices.map((service, i) => {
            const Icon = icons[service.iconName] || Zap;
            return (
              <div key={i} className="service-card bg-white/5 border border-white/10 p-10 rounded-3xl flex flex-col gap-6 hover:bg-white/10 transition-colors">
                <div className="w-12 h-12 bg-app-primary rounded-xl flex items-center justify-center text-black">
                  <Icon size={24} />
                </div>
                <h3 className="text-2xl font-bold">{service.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {service.tags.map(t => (
                    <span key={t} className="text-[10px] uppercase font-bold tracking-widest text-white/40 border border-white/5 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ServicesView;