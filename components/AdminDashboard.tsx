import React, { useState } from 'react';
import { Project, Designer } from '../types';

interface AdminDashboardProps {
  projects: Project[];
  designers: Designer[];
  onUpdateProject: (newProject: Project) => void;
  onUpdateDesigner: (newDesigner: Designer) => void;
  onBack: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ projects, designers, onUpdateProject, onUpdateDesigner, onBack }) => {
  const [activeTab, setActiveTab] = useState<'cases' | 'team' | 'banner'>('cases');

  return (
    <div className="min-h-screen pt-24 px-4 md:px-8 max-w-7xl mx-auto animate-fade-in">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors">
           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        </button>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-white">管理后台</h1>
      </div>

      <div className="flex gap-4 border-b border-gray-800 mb-8 overflow-x-auto">
        {['cases', 'team', 'banner'].map(tab => (
            <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`pb-3 px-4 text-sm font-medium uppercase tracking-wide border-b-2 transition-colors whitespace-nowrap ${activeTab === tab ? 'border-brand-500 text-brand-400' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
            >
                {tab === 'cases' ? '案例管理' : tab === 'team' ? '专家管理' : '首页配置'}
            </button>
        ))}
      </div>

      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 min-h-[500px]">
        {activeTab === 'cases' && (
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold">精选案例列表</h2>
                    <button className="bg-brand-600 hover:bg-brand-500 px-4 py-2 rounded text-sm font-bold transition-colors">添加新案例</button>
                </div>
                <div className="grid gap-4">
                    {projects.map(p => (
                        <div key={p.id} className="flex items-center gap-4 bg-gray-800 p-4 rounded-xl hover:border hover:border-brand-500/30 transition-all">
                            <img src={p.image} className="w-16 h-16 rounded object-cover" alt={p.title} />
                            <div className="flex-1">
                                <h3 className="font-bold">{p.title}</h3>
                                <div className="flex gap-2 mt-1">
                                    <span className="text-[10px] bg-gray-900 px-2 py-0.5 rounded text-gray-400">{p.id}</span>
                                    {p.tags.map(t => <span key={t} className="text-[10px] bg-brand-900/30 text-brand-400 px-2 py-0.5 rounded">{t}</span>)}
                                </div>
                            </div>
                            <button className="text-brand-400 text-sm hover:underline hover:text-brand-300">编辑</button>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {activeTab === 'team' && (
             <div className="space-y-6">
                 <div className="flex justify-between items-center">
                     <h2 className="text-xl font-bold">设计专家列表</h2>
                     <button className="bg-brand-600 hover:bg-brand-500 px-4 py-2 rounded text-sm font-bold transition-colors">添加专家</button>
                 </div>
                 <div className="grid gap-4">
                     {designers.map(d => (
                         <div key={d.id} className="flex items-center gap-4 bg-gray-800 p-4 rounded-xl hover:border hover:border-brand-500/30 transition-all">
                             <img src={d.avatar} className="w-12 h-12 rounded-full object-cover" alt={d.name} />
                             <div className="flex-1">
                                 <h3 className="font-bold">{d.name} <span className="text-gray-500 font-normal">@{d.alias}</span></h3>
                                 <p className="text-xs text-gray-400">{d.role}</p>
                             </div>
                             <div className="flex items-center gap-3">
                                <span className={`w-2 h-2 rounded-full ${d.isAvailable ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                <button className="text-brand-400 text-sm hover:underline hover:text-brand-300">编辑</button>
                             </div>
                         </div>
                     ))}
                 </div>
             </div>
        )}
        
        {activeTab === 'banner' && (
            <div className="flex flex-col items-center justify-center h-64 text-gray-500 border-2 border-dashed border-gray-800 rounded-xl">
                <svg className="w-12 h-12 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                <p>点击上传/替换首页 Banner 图片</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
