
import React, { useState, useRef } from 'react';
import { ViewType } from './types';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import ServicesView from './components/ServicesView';
import PhilosophyView from './components/PhilosophyView';
import WorkView from './components/WorkView';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import SmoothScroll from './components/SmoothScroll';
import ThreeBackground from './components/ThreeBackground';
import gsap from 'gsap';

function App() {
  const [view, setView] = useState<ViewType>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (newView: ViewType) => {
    if (newView === view || isTransitioning) return;
    
    setIsTransitioning(true);
    
    const tl = gsap.timeline({
      onComplete: () => {
        setView(newView);
        window.scrollTo(0, 0);
        
        gsap.to('.view-transition', {
          opacity: 1,
          filter: 'blur(0px)',
          scale: 1,
          duration: 1,
          ease: 'power4.out',
          clearProps: 'all',
          onComplete: () => setIsTransitioning(false)
        });
      }
    });

    tl.to('.view-transition', {
      opacity: 0,
      filter: 'blur(30px)',
      scale: 0.95,
      duration: 0.6,
      ease: 'power2.inOut'
    }, 0);

    if (overlayRef.current) {
      tl.fromTo(overlayRef.current, 
        { scaleY: 0, opacity: 0 },
        { scaleY: 1, opacity: 0.2, duration: 0.4, ease: 'expo.inOut', transformOrigin: 'top' },
        0.2
      );
      tl.to(overlayRef.current, {
        scaleY: 0,
        opacity: 0,
        duration: 0.4,
        ease: 'expo.inOut',
        transformOrigin: 'bottom'
      }, 0.6);
    }
    
    gsap.set('.view-transition', {
      opacity: 0,
      filter: 'blur(30px)',
      scale: 1.05
    });
  };

  return (
    <div className="bg-bg text-text-main font-sans selection:bg-app-primary selection:text-black min-h-screen relative">
      <CustomCursor />
      
      {/* Global 3D Background */}
      <ThreeBackground />
      
      {/* Cinematic Transition Overlay */}
      <div 
        ref={overlayRef}
        className="fixed inset-0 bg-app-primary pointer-events-none z-[200] opacity-0 scale-y-0"
      />

      <Navbar currentView={view} onNavigate={handleNavigate} />
      
      <SmoothScroll>
        <div className="view-transition relative z-10">
          {view === 'home' && <HomeView onNavigate={handleNavigate} />}
          {view === 'services' && <ServicesView />}
          {view === 'philosophy' && <PhilosophyView />}
          {view === 'work' && <WorkView />}
          
          {view !== 'work' && <Footer />}
        </div>
      </SmoothScroll>
    </div>
  );
}

export default App;
