import React from 'react';
import { Project } from '../types';

interface MobileCaseGridProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

const MobileCaseGrid: React.FC<MobileCaseGridProps> = ({ projects, onProjectClick }) => {
  return (
    <div className="grid grid-cols-2 gap-3 px-2">
      {projects.map((project, index) => (
        <div 
          key={project.id}
          onClick={() => onProjectClick(project)}
          className={`
            relative rounded-xl overflow-hidden bg-gray-800 shadow-lg active:scale-95 transition-transform duration-200
            ${index % 2 === 1 ? 'mt-6' : ''} /* Simple waterfall offset effect */
          `}
        >
          <div className="aspect-[3/4] w-full relative">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-transparent" />
            
            <div className="absolute bottom-0 left-0 w-full p-3">
              <span className="inline-block px-2 py-0.5 mb-2 text-[10px] font-bold bg-brand-500/80 backdrop-blur rounded text-white">
                {project.tags[0]}
              </span>
              <h3 className="text-sm font-bold text-white leading-tight mb-1">
                {project.title}
              </h3>
              <p className="text-[10px] text-gray-300 line-clamp-1 opacity-80">
                {project.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MobileCaseGrid;