
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const PhilosophyView: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.phi-content', {
        opacity: 0,
        x: -50,
        duration: 1,
        ease: 'power3.out'
      });
      gsap.from('.phi-sidebar', {
        opacity: 0,
        x: 50,
        duration: 1,
        ease: 'power3.out',
        delay: 0.3
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen pt-32 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24">

        {/* Content (8 columns) */}
        <div className="md:col-span-8 phi-content flex flex-col gap-8 md:gap-12">
          <h1 className="text-5xl md:text-[8vw] lg:text-9xl font-black tracking-tighter leading-[0.9]">
            THE METHOD.
          </h1>

          <div className="space-y-6 md:space-y-8 text-base md:text-2xl text-text-secondary leading-relaxed font-medium">
            <p className="text-white">
              AJ & Co. follows a systems-driven approach to building digital products that perform. We partner with businesses to design, develop, and scale their online presence through structured, data-informed solutions.
            </p>
            <p>
              Our work brings together high-performance web development, strategic digital marketing, and advanced 3D workflows to create digital experiences that are both visually refined and commercially effective. Every decision is intentional, aligned with business objectives, and built for long-term growth.
            </p>
            <p>
              Rather than operating as a short-term vendor, we act as a technical and strategic partner. We focus on clarity, scalability, and execution—delivering solutions that are robust, measurable, and adaptable as your business evolves.
            </p>
          </div>
        </div>

        {/* Sidebar (4 columns) */}
        <div className="md:col-span-4 phi-sidebar pt-12 md:pt-0 pl-0 md:pl-16 border-t md:border-t-0 md:border-l border-white/5 flex flex-col gap-12">
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-app-primary">Core Values</h3>
            <ul className="space-y-6">
              <li>
                <h4 className="font-bold text-xl">Transparency</h4>
                <p className="text-sm text-text-secondary mt-1">Clear communication, realistic timelines, and decisions backed by data.</p>
              </li>
              <li>
                <h4 className="font-bold text-xl">Performance-Driven Design</h4>
                <p className="text-sm text-text-secondary mt-1">Design and technology working together to deliver speed, usability, and results.</p>
              </li>
              <li>
                <h4 className="font-bold text-xl">Scalable Growth</h4>
                <p className="text-sm text-text-secondary mt-1">Systems built to grow with your business, not limit it.</p>
              </li>
            </ul>
          </div>

          <div className="bg-white/5 p-8 rounded-2xl">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Contact & Strategy</h3>
            <p className="text-sm text-text-secondary">
              Ready to build a strong digital foundation?<br />
              Let’s start with a focused discovery and strategy session.
            </p>
            <a
              href="mailto:ajandco@gmail.com"
              className="inline-block mt-6 text-app-primary font-bold text-sm uppercase tracking-widest border-b border-app-primary"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhilosophyView;
