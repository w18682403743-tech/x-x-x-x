import React, { useState } from 'react';
import { EstimationRequest, EstimationResult, Designer } from '../types';
import { estimateProject } from '../services/geminiService';

interface EstimationFormProps {
  designers: Designer[];
}

const PROJECT_TYPES = [
  { id: 'Web Website', label: '官网/门户', icon: '🖥️' },
  { id: 'B-End System', label: '后台系统', icon: '⚙️' },
  { id: 'Mobile App/H5', label: '移动端/H5', icon: '📱' },
  { id: 'Data Visualization', label: '数据大屏', icon: '📊' },
];

const COMPLEXITY_LEVELS = [
  { id: 'Low', label: '简单', color: 'bg-green-500' },
  { id: 'Medium', label: '中等', color: 'bg-yellow-500' },
  { id: 'High', label: '复杂', color: 'bg-red-500' },
];

const EstimationForm: React.FC<EstimationFormProps> = ({ designers }) => {
  const [formData, setFormData] = useState<EstimationRequest>({
    projectType: 'Web Website',
    pageCount: 5,
    complexity: 'Medium',
    description: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EstimationResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await estimateProject(formData);
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("AI estimation failed. Please check your API key or try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 bg-gray-900 lg:border border-gray-800 rounded-3xl p-4 md:p-10 shadow-2xl">
      {/* Input Section */}
      <div>
        <h3 className="text-xl md:text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <span className="text-brand-400">AI</span> 智能估时与派单
        </h3>
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Slider: Project Type */}
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-3">项目类型</label>
            <div className="flex overflow-x-auto pb-2 gap-3 no-scrollbar scroll-smooth snap-x">
              {PROJECT_TYPES.map(type => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setFormData({...formData, projectType: type.id})}
                  className={`
                    flex-shrink-0 snap-start
                    flex flex-col items-center justify-center
                    w-24 h-20 rounded-xl border-2 transition-all duration-200
                    ${formData.projectType === type.id 
                      ? 'border-brand-500 bg-brand-900/30 text-white shadow-lg shadow-brand-500/10' 
                      : 'border-gray-700 bg-gray-800 text-gray-400 hover:bg-gray-700'
                    }
                  `}
                >
                  <span className="text-2xl mb-1">{type.icon}</span>
                  <span className="text-xs font-medium">{type.label}</span>
                </button>
              ))}
            </div>
          </div>
          
          {/* Slider: Page Count */}
          <div>
            <div className="flex justify-between items-end mb-2">
              <label className="text-sm font-medium text-gray-400">页面数量 (预估)</label>
              <span className="text-2xl font-bold text-brand-400 font-mono">
                {formData.pageCount} <span className="text-sm text-gray-500">页</span>
              </span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="50" 
              step="1"
              value={formData.pageCount}
              onChange={(e) => setFormData({...formData, pageCount: parseInt(e.target.value)})}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand-500 hover:accent-brand-400"
            />
            <div className="flex justify-between text-xs text-gray-600 mt-1 font-mono">
              <span>1</span>
              <span>10</span>
              <span>20</span>
              <span>30</span>
              <span>40</span>
              <span>50+</span>
            </div>
          </div>

          {/* Segmented Control: Complexity */}
          <div>
             <label className="block text-sm font-medium text-gray-400 mb-3">复杂度</label>
             <div className="bg-gray-800 p-1 rounded-xl flex">
               {COMPLEXITY_LEVELS.map(level => (
                 <button
                    key={level.id}
                    type="button"
                    onClick={() => setFormData({...formData, complexity: level.id})}
                    className={`
                      flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200
                      ${formData.complexity === level.id
                        ? 'bg-gray-700 text-white shadow-sm'
                        : 'text-gray-500 hover:text-gray-300'
                      }
                    `}
                 >
                   {level.label}
                 </button>
               ))}
             </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">需求描述 (可选)</label>
            <textarea 
              rows={2}
              placeholder="简述设计风格或特殊功能需求..."
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg p-3 focus:ring-2 focus:ring-brand-500 focus:outline-none text-sm"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gradient-to-r from-brand-600 to-brand-400 hover:from-brand-500 hover:to-brand-300 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-500/20 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                正在计算...
              </>
            ) : '开始评估'}
          </button>
        </form>
      </div>

      {/* Result Section */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50 flex flex-col justify-center min-h-[300px] mt-6 lg:mt-0">
        {!result ? (
          <div className="text-center text-gray-500">
            <div className="text-5xl md:text-6xl mb-4 grayscale opacity-50">🤖</div>
            <p className="text-sm md:text-base">配置上方参数，AI 为您定制排期</p>
          </div>
        ) : (
          <div className="animate-fade-in">
            <h4 className="text-lg font-bold text-white mb-4 flex justify-between items-center">
              评估结果
              <span className="text-xs font-normal text-brand-400 bg-brand-900/30 px-2 py-1 rounded">AI Generated</span>
            </h4>
            
            {/* Timeline Bars */}
            <div className="space-y-4 mb-6">
              <TimelineBar label="风格提案" days={result.timeline.styleProposal} color="bg-blue-500" />
              <TimelineBar label="设计制作" days={result.timeline.production} color="bg-indigo-500" />
              <TimelineBar label="沟通评审" days={result.timeline.communication + result.timeline.review} color="bg-purple-500" />
              <TimelineBar label="走查交付" days={result.timeline.qaAndHandover} color="bg-teal-500" />
              
              <div className="pt-4 border-t border-gray-700 flex justify-between items-end">
                <span className="text-sm text-gray-400">总预估工期</span>
                <span className="text-3xl font-bold text-brand-400">{result.timeline.totalDays} <span className="text-sm text-gray-300 font-normal">天</span></span>
              </div>
            </div>

            <h4 className="text-sm font-bold text-gray-300 mb-3 uppercase tracking-wider">推荐设计师</h4>
            <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
              {result.recommendedDesignerIds.map(id => {
                const d = designers.find(designer => designer.id === id);
                if (!d) return null;
                return (
                  <div key={id} className="flex-shrink-0 flex items-center gap-2 bg-gray-900/80 p-1.5 pr-3 rounded-full border border-gray-700">
                     <img src={d.avatar} alt={d.name} className="w-8 h-8 rounded-full" />
                     <div className="text-xs">
                        <div className="text-white font-bold">{d.name}</div>
                        <div className="text-brand-500 scale-90 origin-left">{d.role}</div>
                     </div>
                  </div>
                );
              })}
            </div>
            
            <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-700">
              <p className="text-xs text-gray-400 italic leading-relaxed">"{result.reasoning}"</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const TimelineBar = ({ label, days, color }: { label: string, days: number, color: string }) => {
  const widthPercentage = Math.min(100, Math.max(10, days * 10)); 
  
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-400">{label}</span>
        <span className="text-gray-300 font-mono">{days}d</span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <div 
          className={`h-full ${color} rounded-full transition-all duration-1000 ease-out`} 
          style={{ width: `${widthPercentage}%` }}
        />
      </div>
    </div>
  );
};

export default EstimationForm;