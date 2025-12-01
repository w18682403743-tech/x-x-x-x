import React from 'react';
import { Designer } from '../types';

interface DesignerCardProps {
  designer: Designer;
}

const DesignerCard: React.FC<DesignerCardProps> = ({ designer }) => {
  return (
    <div className="group relative z-10 hover:z-50">
      <div 
        className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-3 md:p-6 flex flex-col items-center hover:border-brand-500/50 transition-all duration-300 cursor-default"
      >
        <div className="relative mb-3 md:mb-4">
          <div className={`absolute bottom-0.5 right-0.5 w-3 h-3 md:w-4 md:h-4 rounded-full border-2 border-gray-800 ${designer.isAvailable ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
          <img 
            src={designer.avatar} 
            alt={designer.name} 
            className="w-16 h-16 md:w-24 md:h-24 rounded-full object-cover border-2 border-gray-700 group-hover:border-brand-500 transition-colors"
          />
        </div>
        
        <h3 className="text-sm md:text-lg font-bold text-white text-center leading-tight">
          {designer.name} 
          <span className="block md:inline text-brand-400 text-xs font-normal md:ml-1 mt-1 md:mt-0">@{designer.alias}</span>
        </h3>
        <p className="text-gray-400 text-xs md:text-sm mb-2 md:mb-3 text-center scale-90 md:scale-100">{designer.role}</p>
        
        <div className="w-full h-px bg-gray-700 my-1 md:my-2"></div>
        
        <div className="flex flex-wrap justify-center gap-1.5 md:gap-2 mt-1 md:mt-2">
          {designer.specialties.slice(0, 3).map((skill) => (
            <span key={skill} className="px-1.5 py-0.5 md:px-2 md:py-1 text-[10px] md:text-xs bg-gray-900 text-gray-300 rounded whitespace-nowrap">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Hover Popover */}
      <div className="absolute opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:-translate-y-2 z-50 bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 bg-gray-900 border border-brand-500/30 rounded-xl shadow-2xl p-4 pointer-events-none md:pointer-events-auto">
        {/* Arrow */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-gray-900 border-r border-b border-brand-500/30 rotate-45"></div>
        
        <div className="mb-3">
            <h4 className="text-xs font-bold text-gray-400 uppercase mb-2 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
              过往案例
            </h4>
            <div className="flex flex-wrap gap-1.5">
                {designer.pastProjects.map((p, i) => (
                    <span key={i} className="text-[10px] bg-gray-800 border border-gray-700 px-2 py-0.5 rounded text-gray-300">{p}</span>
                ))}
            </div>
        </div>
        
        <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase mb-2 flex items-center gap-1">
               <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
               最新评价
            </h4>
            {designer.reviews.length > 0 ? (
                <div className="bg-gray-800/50 p-2.5 rounded border border-gray-700 relative">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-bold text-brand-400">{designer.reviews[0].client}</span>
                        <div className="flex text-[10px] text-yellow-500">
                            {'★'.repeat(Math.round(designer.reviews[0].rating))}
                        </div>
                    </div>
                    <p className="text-[10px] text-gray-300 italic leading-tight">"{designer.reviews[0].comment}"</p>
                </div>
            ) : (
                <p className="text-[10px] text-gray-500">暂无评价</p>
            )}
        </div>
      </div>
    </div>
  );
};

export default DesignerCard;
