import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';
import { ViewType } from '../types';
import { X, Menu } from 'lucide-react';
import gsap from 'gsap';

interface NavbarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    if (!isOpen) {
      gsap.fromTo('.menu-item', 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power3.out', delay: 0.2 }
      );
    }
    setIsOpen(!isOpen);
  };

  const handleNav = (view: ViewType) => {
    setIsOpen(false);
    onNavigate(view);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full p-8 flex justify-between items-center z-[100] mix-blend-difference">
        <div 
          className="text-white font-black tracking-tighter text-xl cursor-pointer hover-trigger"
          onClick={() => onNavigate('home')}
        >
          HYBRID ARKS
        </div>

        <button 
          onClick={toggleMenu}
          className="text-white flex items-center gap-4 group hover-trigger"
        >
          <span className="text-xs font-bold uppercase tracking-widest group-hover:text-app-primary transition-colors">
            {isOpen ? 'Close' : 'Menu'}
          </span>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <div className={`fixed inset-0 bg-bg z-[90] flex flex-col items-center justify-center transition-transform duration-700 ease-in-out ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.view}
              onClick={() => handleNav(item.view)}
              className="menu-item text-5xl md:text-8xl font-black text-white hover:text-app-primary transition-colors tracking-tighter"
            >
              {item.label}
            </button>
          ))}
        </div>
        
        <div className="absolute bottom-12 w-full px-12 flex justify-between text-xs font-bold uppercase tracking-widest text-text-secondary">
          <div className="flex gap-8">
            <a 
              href="https://www.instagram.com/hybridarks.digital?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a 
              href="https://www.linkedin.com/company/hybrid-arks-digital/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
          <a href="mailto:hybridarks@gmail.com" className="hover:text-white transition-colors">hybridarks@gmail.com</a>
        </div>
      </div>
    </>
  );
};

export default Navbar;