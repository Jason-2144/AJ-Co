import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-32 px-12 border-t border-white/5 bg-bg relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        
        <h2 className="text-[12vw] font-black leading-[0.8] tracking-tighter text-white/10 uppercase pointer-events-none">
          LET’S GROW. TOGETHER.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-end">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-app-primary">Inquiries</span>
            <div className="flex flex-col gap-1">
              <a 
                href="mailto:hybridarks@gmail.com" 
                className="text-base md:text-lg font-bold hover:text-app-primary transition-colors"
              >
                hybridarks@gmail.com
              </a>
              <a 
                href="tel:+918015898194" 
                className="text-sm md:text-base font-bold hover:text-app-primary transition-colors text-text-secondary"
              >
                +91 80158 98194
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-text-secondary">Global Studio</span>
            <p className="text-sm font-medium">Remote-first. Strategy-driven. Built for the modern web.</p>
          </div>

          <div className="flex flex-col gap-4 items-end">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-app-primary animate-pulse shadow-[0_0_10px_#00ff7f]" />
              <span className="text-xs font-bold uppercase tracking-widest text-app-primary">System Operational</span>
            </div>
            <div className="flex gap-6 mt-2">
              <a 
                href="https://www.instagram.com/hybridarks.digital?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-xs font-bold uppercase hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a 
                href="https://www.linkedin.com/company/hybrid-arks-digital/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-xs font-bold uppercase hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex justify-between text-[10px] font-bold uppercase tracking-widest text-text-secondary">
          <span>© 2024 Hybrid ARKS Studio</span>
          <span>Designed with Aesthetic Functionality</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;