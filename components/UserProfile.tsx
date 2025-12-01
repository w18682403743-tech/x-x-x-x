import React from 'react';

interface UserProfileProps {
  onBack: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen pt-24 px-4 md:px-8 max-w-4xl mx-auto animate-fade-in">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
           返回首页
        </button>

        <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 shadow-2xl">
            <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center text-5xl font-bold text-white shadow-2xl border-4 border-gray-800 relative">
                    琦
                    <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-4 border-gray-900 rounded-full"></div>
                </div>
                <div className="text-center md:text-left flex-1">
                    <h1 className="text-3xl font-bold text-white mb-2">琦 (Admin)</h1>
                    <p className="text-gray-400">数马UED团队 - 核心管理员</p>
                    <div className="flex gap-3 justify-center md:justify-start mt-4">
                        <span className="bg-green-900/30 text-green-400 px-3 py-1 rounded-full text-xs font-bold border border-green-500/20">Active</span>
                        <span className="bg-blue-900/30 text-blue-400 px-3 py-1 rounded-full text-xs font-bold border border-blue-500/20">Level 5</span>
                    </div>
                </div>
                <div className="ml-auto">
                    <button className="px-6 py-2 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors text-sm">编辑资料</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <svg className="w-5 h-5 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        平台操作记录
                    </h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="flex items-start gap-3 bg-gray-800/50 p-3 rounded-lg border border-gray-700/50">
                                <div className="w-2 h-2 mt-2 bg-brand-500 rounded-full shadow-[0_0_8px_rgba(14,165,233,0.5)]"></div>
                                <div>
                                    <p className="text-sm text-gray-300">更新了“学习强国”案例的预览图</p>
                                    <p className="text-xs text-gray-500 mt-1">2小时前</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                         <svg className="w-5 h-5 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" /></svg>
                        AI 评估历史
                    </h3>
                    <div className="space-y-4">
                        <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                             <div className="flex justify-between mb-2">
                                <span className="font-bold text-brand-400">B端后台系统</span>
                                <span className="text-xs text-gray-500">昨天</span>
                             </div>
                             <p className="text-xs text-gray-400 mb-2">页面: 20页 | 复杂度: 高</p>
                             <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden"><div className="w-3/4 h-full bg-brand-500 rounded-full"></div></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default UserProfile;
