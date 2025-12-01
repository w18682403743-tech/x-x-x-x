import React from 'react';

interface DocumentationProps {
  onBack: () => void;
}

const Documentation: React.FC<DocumentationProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen pt-24 px-4 md:px-8 max-w-5xl mx-auto animate-fade-in text-gray-300 pb-20">
      <button 
        onClick={onBack} 
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors group"
      >
        <div className="p-2 rounded-full bg-gray-800 group-hover:bg-gray-700 transition-colors">
           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </div>
        <span className="font-medium">返回首页</span>
      </button>

      <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">项目设计文档</h1>
        <p className="text-xl text-gray-500 mb-12">数马 UED 官网 (Digital Engine UED Portal) v2.0</p>

        <div className="prose prose-invert prose-lg max-w-none">
          
          {/* Design Specs */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-brand-400 mb-6 flex items-center gap-3">
              <span className="text-3xl">🎨</span> 设计说明书 (Design Specs)
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50">
                <h3 className="text-lg font-bold text-white mb-3">核心理念</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  以 <strong>"Digital Future"</strong> 为核心，融合极光流体动效与磨砂玻璃质感，打造沉浸式 B 端科技美学。
                </p>
              </div>
              <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50">
                 <h3 className="text-lg font-bold text-white mb-3">交互原则</h3>
                 <p className="text-gray-400 text-sm leading-relaxed">
                   <strong>无界交互：</strong> 取消传统输入框边框，使用光效反馈状态。<br/>
                   <strong>深度感知：</strong> 利用鼠标视差与卡片 3D 堆叠增加空间感。
                 </p>
              </div>
            </div>

            <div className="space-y-4">
               <h3 className="text-lg font-bold text-white">视觉体系</h3>
               <ul className="list-disc pl-5 space-y-2 text-gray-400">
                 <li><strong>背景色:</strong> <span className="inline-block w-3 h-3 rounded-full bg-[#020617] mr-1"></span> Midnight Navy (#020617)</li>
                 <li><strong>主色调:</strong> <span className="inline-block w-3 h-3 rounded-full bg-[#38bdf8] mr-1"></span> Sky Blue (#38bdf8)</li>
                 <li><strong>字体:</strong> Inter, System UI (强调数字阅读体验)</li>
               </ul>
            </div>
          </section>

          <hr className="border-gray-800 my-12" />

          {/* PRD */}
          <section>
            <h2 className="text-2xl font-bold text-brand-400 mb-6 flex items-center gap-3">
              <span className="text-3xl">📄</span> 产品需求文档 (PRD)
            </h2>

            <div className="space-y-10">
              {/* Module 1 */}
              <div>
                <h3 className="text-xl font-bold text-white mb-3">1. 首页 Hero 与 智能搜索</h3>
                <div className="bg-gray-800 p-5 rounded-xl border-l-4 border-brand-500">
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li><strong>流光背景:</strong> 随鼠标移动产生视差偏移，模拟极光流动。</li>
                    <li><strong>无界搜索:</strong> 输入关键词（如 "APP", "张伟"）实时检索案例与设计师。</li>
                    <li><strong>反馈:</strong> 聚焦时底部光线点亮，支持回车跳转结果页。</li>
                  </ul>
                </div>
              </div>

              {/* Module 2 */}
              <div>
                <h3 className="text-xl font-bold text-white mb-3">2. 案例展示体系</h3>
                <div className="bg-gray-800 p-5 rounded-xl border-l-4 border-purple-500">
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li><strong>精选案例 (3D Stack):</strong> 桌面端悬停放大，移动端支持触摸左右滑动切换。</li>
                    <li><strong>案例库 (Waterfall):</strong> 移动端自动切换为双列瀑布流布局。</li>
                    <li><strong>详情弹窗:</strong> 展示高清大图、标签、参与设计师，支持跳转 DMore/线上链接。</li>
                  </ul>
                </div>
              </div>

              {/* Module 3 */}
              <div>
                <h3 className="text-xl font-bold text-white mb-3">3. AI 智能估时</h3>
                <div className="bg-gray-800 p-5 rounded-xl border-l-4 border-green-500">
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li><strong>输入:</strong> 项目类型、页面量 (滑块)、复杂度、描述。</li>
                    <li><strong>模型:</strong> 集成 Google Gemini 2.5 Flash 模型。</li>
                    <li><strong>输出:</strong> 智能生成甘特图 (Gantt) 与 人员推荐 (匹配技能与空闲状态)。</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Documentation;