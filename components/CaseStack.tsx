import React, { useState, useRef, useEffect } from 'react';
import { Project } from '../types';

interface CaseStackProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

const CaseStack: React.FC<CaseStackProps> = ({ projects, onProjectClick }) => {
  // Initialize active index to the middle of the deck
  const [activeIndex, setActiveIndex] = useState(Math.floor(projects.length / 2));
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  
  // Swipe Logic Refs
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const minSwipeDistance = 40;

  // Handle Resize for Responsive Logic
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;

  const handleCardClick = (index: number, project: Project) => {
    if (index === activeIndex) {
      onProjectClick(project);
    } else {
      setActiveIndex(index);
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && activeIndex < projects.length - 1) {
      setActiveIndex(prev => prev + 1);
    }
    if (isRightSwipe && activeIndex > 0) {
      setActiveIndex(prev => prev - 1);
    }
  };

  return (
    <div 
      className="relative w-full h-[520px] md:h-[600px] flex flex-col justify-center items-center overflow-hidden touch-pan-y selection:bg-transparent"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Container for the cards */}
      <div className="relative w-full max-w-6xl h-full flex justify-center items-center perspective-1000">
        {projects.map((project, index) => {
          // Calculate distance based on the dynamic activeIndex
          const distanceFromActive = index - activeIndex;
          const absDistance = Math.abs(distanceFromActive);
          
          // Config Values
          let xOffsetBase = 160; 
          let scaleFactor = 0.05;
          let zIndexBase = 30 - absDistance;
          let opacity = 1;

          if (isMobile) {
            // Mobile Specifics:
            // - Cards are much wider (85vw)
            // - Offset is tight enough to show layers but pushed off screen
            xOffsetBase = 35; 
            scaleFactor = 0.08;
            
            // Fade out distant cards on mobile to reduce clutter
            if (absDistance > 2) opacity = 0;
          }
          
          const isActive = index === activeIndex;

          return (
            <div
              key={project.id}
              className={`
                absolute top-1/2 left-1/2
                w-[85vw] h-[460px] md:w-80 md:h-[30rem]
                bg-gray-800 rounded-2xl shadow-2xl border border-gray-700
                transition-all duration-500 cubic-bezier(0.25, 0.8, 0.25, 1)
                cursor-pointer
                will-change-transform
              `}
              style={{
                zIndex: isActive ? 100 : zIndexBase,
                opacity: opacity,
                transform: `
                  translate(
                    calc(-50% + ${distanceFromActive * xOffsetBase}px), 
                    calc(-50% + ${Math.abs(distanceFromActive) * (isMobile ? 15 : 0)}px)
                  ) 
                  scale(${1 - (absDistance * scaleFactor)})
                  ${isMobile && !isActive ? `rotate(${distanceFromActive * 2}deg)` : ''}
                `,
                boxShadow: isActive ? '0 25px 50px -12px rgba(0, 0, 0, 0.5)' : '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
              }}
              onClick={() => handleCardClick(index, project)}
            >
              {/* Card visual content */}
              <div className="h-full w-full flex flex-col relative overflow-hidden rounded-2xl">
                
                {/* Image Cover */}
                <div className="h-3/4 w-full relative overflow-hidden">
                  <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isActive ? 'opacity-0' : 'opacity-100'} z-10`} />
                  
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  
                  {/* Floating Tag */}
                  {(isActive) && (
                    <div className="absolute top-4 right-4 z-20 animate-fade-in">
                      <span className="bg-brand-500/90 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                        {project.tags[0]}
                      </span>
                    </div>
                  )}
                </div>
                
                {/* Text Content */}
                <div className="h-1/4 bg-gray-900 p-5 flex flex-col justify-center border-t border-gray-700/50 relative z-30">
                  <h3 className={`text-lg md:text-xl font-bold text-white mb-1 transition-colors ${isActive ? 'text-brand-400' : ''}`}>
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Mobile Pagination Dots */}
      <div className="absolute bottom-2 left-0 w-full flex justify-center gap-2 md:hidden z-50">
          {projects.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1.5 rounded-full transition-all duration-300 ${idx === activeIndex ? 'bg-brand-400 w-6' : 'bg-gray-700 w-1.5'}`} 
            />
          ))}
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-32 bg-brand-600/10 blur-[60px] rounded-full pointer-events-none" />
    </div>
  );
};

export default CaseStack;