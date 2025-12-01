import React from 'react';
import { Project } from '../types';

interface MoreCaseGridProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

const MoreCaseGrid: React.FC<MoreCaseGridProps> = ({ projects, onProjectClick }) => {
  return (
    <div className="w-full">
      {/* Mobile: Masonry Layout (CSS Columns) - Waterfall */}
      <div className="block md:hidden columns-2 gap-3 space-y-3">
        {projects.map((project, index) => (
          <div 
            key={project.id} 
            className="break-inside-avoid mb-3 bg-gray-800 rounded-lg overflow-hidden shadow-lg active:scale-95 transition-transform"
            onClick={() => onProjectClick(project)}
          >
             <div className="relative">
                 <img src={project.image} className="w-full h-auto object-cover" loading="lazy" alt={project.title} />
                 <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
                 <div className="absolute bottom-2 left-2">
                     <span className="text-[10px] text-white bg-brand-500/80 px-1.5 py-0.5 rounded backdrop-blur-sm">{project.tags[0]}</span>
                 </div>
             </div>
             <div className="p-3">
                <h3 className="text-xs font-bold text-white mb-1 line-clamp-1">{project.title}</h3>
                <p className="text-[10px] text-gray-400 line-clamp-2">{project.description}</p>
             </div>
          </div>
        ))}
      </div>

      {/* Desktop: Grid Layout (Row of 4) */}
      <div className="hidden md:grid grid-cols-4 gap-6">
        {projects.map((project) => (
            <div 
                key={project.id}
                className="group relative bg-gray-800 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-brand-500/20"
                onClick={() => onProjectClick(project)}
            >
                <div className="h-40 overflow-hidden relative">
                    <img src={project.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={project.title} />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                </div>
                <div className="p-4">
                    <h3 className="text-base font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-xs text-gray-400 line-clamp-2 mb-3 h-8">{project.description}</p>
                    <div className="flex gap-2">
                        {project.tags.slice(0, 2).map(t => (
                            <span key={t} className="text-[10px] px-2 py-1 bg-gray-900 text-gray-300 rounded-full">{t}</span>
                        ))}
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default MoreCaseGrid;
