import React from 'react';
import { Project, Designer } from '../types';
import MoreCaseGrid from './MoreCaseGrid';
import TeamGrid from './TeamGrid';

interface SearchResultsProps {
  query: string;
  matchedProjects: Project[];
  matchedDesigners: Designer[];
  onBack: () => void;
  onProjectClick: (project: Project) => void;
}

const SearchResults: React.FC<SearchResultsProps> = ({ 
  query, 
  matchedProjects, 
  matchedDesigners, 
  onBack,
  onProjectClick
}) => {
  return (
    <div className="min-h-screen pt-24 px-4 md:px-8 max-w-7xl mx-auto animate-fade-in">
      <button 
        onClick={onBack} 
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors group"
      >
        <div className="p-2 rounded-full bg-gray-800 group-hover:bg-gray-700 transition-colors">
           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </div>
        <span className="font-medium">返回首页</span>
      </button>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">
          搜索结果: <span className="text-brand-400">"{query}"</span>
        </h1>
        <p className="text-gray-400">
          找到 {matchedProjects.length} 个案例和 {matchedDesigners.length} 位设计师
        </p>
      </div>

      {/* Projects Results */}
      {matchedProjects.length > 0 && (
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-6">
             <h2 className="text-xl font-bold text-white flex items-center gap-2">
               <span className="text-2xl">📱</span> 相关案例
             </h2>
             <div className="h-px bg-gray-800 flex-1"></div>
          </div>
          <MoreCaseGrid projects={matchedProjects} onProjectClick={onProjectClick} />
        </div>
      )}

      {/* Designers Results */}
      {matchedDesigners.length > 0 && (
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-6">
             <h2 className="text-xl font-bold text-white flex items-center gap-2">
               <span className="text-2xl">👨‍🎨</span> 相关设计师
             </h2>
             <div className="h-px bg-gray-800 flex-1"></div>
          </div>
          <TeamGrid designers={matchedDesigners} />
        </div>
      )}

      {matchedProjects.length === 0 && matchedDesigners.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-gray-900/50 rounded-3xl border border-gray-800">
          <div className="text-6xl mb-4 grayscale opacity-30">🔍</div>
          <h3 className="text-xl font-bold text-gray-300 mb-2">未找到相关内容</h3>
          <p className="text-gray-500">尝试更换关键词，例如 "APP"、"B端" 或设计师名字</p>
          <button 
            onClick={onBack}
            className="mt-6 px-6 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-medium transition-colors"
          >
            返回首页
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchResults;