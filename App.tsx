import React, { useState, useEffect, useRef } from 'react';
import { PROJECTS as INITIAL_PROJECTS, DESIGNERS as INITIAL_DESIGNERS, MORE_PROJECTS as INITIAL_MORE_PROJECTS } from './constants';
import { Project, Designer, ViewState } from './types';
import CaseStack from './components/CaseStack';
import MoreCaseGrid from './components/MoreCaseGrid';
import TeamGrid from './components/TeamGrid';
import EstimationForm from './components/EstimationForm';
import Modal from './components/Modal';
import UserProfile from './components/UserProfile';
import AdminDashboard from './components/AdminDashboard';
import SearchResults from './components/SearchResults';
import Documentation from './components/Documentation';

// Embedded SVG Logo
const LOGO_IMG_SRC = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 80' fill='none'%3E%3Cpath d='M20 20H50C65 20 75 30 75 45C75 60 65 70 50 70H20V20Z' stroke='white' stroke-width='8' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M35 35H50C55 35 60 38 60 45C60 52 55 55 50 55H35V35Z' fill='white'/%3E%3Cpath d='M85 20H115M85 45H110M85 70H115' stroke='white' stroke-width='8' stroke-linecap='round'/%3E%3Ctext x='130' y='58' font-family='sans-serif' font-weight='bold' font-size='42' fill='white'%3E%E6%95%B0%E5%AD%97%E9%A9%AC%E5%8A%9B%3C/text%3E%3C/svg%3E";

const App: React.FC = () => {
  // State for Data
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [moreProjects, setMoreProjects] = useState<Project[]>(INITIAL_MORE_PROJECTS);
  const [designers, setDesigners] = useState<Designer[]>(INITIAL_DESIGNERS);

  // State for UI
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<'cases' | 'team' | 'estimate'>('cases');
  const [currentView, setCurrentView] = useState<ViewState | 'search' | 'docs'>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{projects: Project[], designers: Designer[]}>({ projects: [], designers: [] });

  // Mouse Move Effect for Hero
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX / width) - 0.5;
    const y = (clientY / height) - 0.5;
    setMousePosition({ x, y });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const query = searchQuery.toLowerCase();

    // Filter Projects (Featured + More)
    const allProjects = [...projects, ...moreProjects];
    const matchedProjects = allProjects.filter(p => 
      p.title.toLowerCase().includes(query) || 
      p.tags.some(t => t.toLowerCase().includes(query)) ||
      p.description.toLowerCase().includes(query)
    );

    // Filter Designers
    const matchedDesigners = designers.filter(d => 
      d.name.toLowerCase().includes(query) ||
      d.alias.toLowerCase().includes(query) ||
      d.role.toLowerCase().includes(query) ||
      d.specialties.some(s => s.toLowerCase().includes(query))
    );

    setSearchResults({ projects: matchedProjects, designers: matchedDesigners });
    setCurrentView('search');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Scroll Spy to update active tab
  useEffect(() => {
    if (currentView !== 'home') return;

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.id === 'cases') setActiveTab('cases');
          if (entry.target.id === 'team') setActiveTab('team');
          if (entry.target.id === 'estimate') setActiveTab('estimate');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, [currentView]);

  const scrollToSection = (id: 'cases' | 'team' | 'estimate') => {
    if (currentView !== 'home') {
        setCurrentView('home');
        setTimeout(() => {
            const element = document.getElementById(id);
            if (element) {
                const yOffset = window.innerWidth < 768 ? -20 : -100; 
                const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
                window.scrollTo({top: y, behavior: 'smooth'});
            }
        }, 100);
    } else {
        setActiveTab(id);
        const element = document.getElementById(id);
        if (element) {
            const yOffset = window.innerWidth < 768 ? -20 : -100; 
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({top: y, behavior: 'smooth'});
        }
    }
  };

  if (currentView === 'profile') {
      return <UserProfile onBack={() => setCurrentView('home')} />;
  }

  if (currentView === 'admin') {
      return (
          <AdminDashboard 
            projects={projects}
            designers={designers}
            onUpdateProject={(p) => console.log('Update P', p)}
            onUpdateDesigner={(d) => console.log('Update D', d)}
            onBack={() => setCurrentView('home')}
          />
      );
  }

  if (currentView === 'search') {
    return (
      <SearchResults 
        query={searchQuery}
        matchedProjects={searchResults.projects}
        matchedDesigners={searchResults.designers}
        onBack={() => setCurrentView('home')}
        onProjectClick={handleProjectClick}
      />
    );
  }

  if (currentView === 'docs') {
    return <Documentation onBack={() => setCurrentView('home')} />;
  }

  return (
    <div className="min-h-screen bg-brand-darker text-gray-100 font-sans selection:bg-brand-500 selection:text-white pb-24 md:pb-0">
      
      {/* Top Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${currentView === 'home' ? 'bg-transparent backdrop-blur-sm' : 'bg-brand-darker/80 backdrop-blur-md border-b border-gray-800/50'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex justify-between items-center">
          
          {/* Left: Menu & Logo */}
          <div className="flex items-center gap-4">
             {/* Dropdown Menu Trigger */}
             <div className="relative" ref={menuRef}>
                 <button 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                 >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                 </button>

                 {/* Dropdown Content */}
                 {isMenuOpen && (
                     <div className="absolute top-full left-0 mt-2 w-56 bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 rounded-xl shadow-2xl py-2 z-50 animate-fade-in origin-top-left">
                         <div className="px-4 py-2 text-xs font-bold text-gray-500 uppercase tracking-wider">快捷入口</div>
                         <button 
                            onClick={() => { setCurrentView('docs'); setIsMenuOpen(false); }}
                            className="w-full text-left px-4 py-2 hover:bg-gray-800 text-sm flex items-center gap-2 transition-colors text-white"
                         >
                             <span className="text-xl">📄</span> 项目文档 (PRD)
                         </button>
                         <button className="w-full text-left px-4 py-2 hover:bg-gray-800 text-sm flex items-center gap-2 transition-colors">
                             <span className="text-xl">📊</span> AI 评估记录
                         </button>
                         <button className="w-full text-left px-4 py-2 hover:bg-gray-800 text-sm flex items-center gap-2 transition-colors">
                             <span className="text-xl">🤝</span> 合作记录
                         </button>
                         <div className="h-px bg-gray-800 my-1"></div>
                         <button 
                            onClick={() => { setCurrentView('admin'); setIsMenuOpen(false); }}
                            className="w-full text-left px-4 py-2 hover:bg-gray-800 text-sm flex items-center gap-2 text-brand-400 font-medium transition-colors"
                         >
                             <span className="text-xl">⚙️</span> 管理后台
                         </button>
                     </div>
                 )}
             </div>

            <div className="w-auto flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
                <img src={LOGO_IMG_SRC} alt="Digital Engine Logo" className="h-8 md:h-10 w-auto object-contain" />
                <span className="text-xs md:text-sm font-bold tracking-wider text-gray-400 border-l border-gray-600 pl-3 uppercase">UED</span>
            </div>
          </div>

          {/* Center: Sliding Tabs (Desktop Only) */}
          <div className="hidden md:block opacity-0 lg:opacity-100 transition-opacity duration-500">
            <div className="relative bg-white/5 border border-white/10 rounded-full p-1.5 flex items-center shadow-inner backdrop-blur-md">
              <div 
                className="absolute top-1.5 bottom-1.5 bg-brand-500/80 rounded-full shadow-md transition-all duration-300 ease-out z-0"
                style={{
                  left: activeTab === 'cases' ? '6px' : activeTab === 'team' ? 'calc(33.33% + 2px)' : 'calc(66.66% - 2px)',
                  width: 'calc(33.33% - 4px)'
                }}
              />
              <div className="relative z-10 grid grid-cols-3 gap-1 w-[380px]">
                <button onClick={() => scrollToSection('cases')} className={`flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${activeTab === 'cases' ? 'text-white' : 'text-gray-300 hover:text-white'}`}>
                  案例展示
                </button>
                <button onClick={() => scrollToSection('team')} className={`flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${activeTab === 'team' ? 'text-white' : 'text-gray-300 hover:text-white'}`}>
                  设计团队
                </button>
                <button onClick={() => scrollToSection('estimate')} className={`flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${activeTab === 'estimate' ? 'text-white' : 'text-gray-300 hover:text-white'}`}>
                  AI 智能估时
                </button>
              </div>
            </div>
          </div>

          {/* Right: User */}
          <div className="flex justify-end items-center gap-4">
            <button 
                onClick={() => setCurrentView('profile')}
                className="flex items-center gap-3 group"
            >
               <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/10 border-2 border-white/20 overflow-hidden flex items-center justify-center shadow-lg group-hover:border-brand-400 transition-colors">
                 <img src="https://picsum.photos/100/100?random=88" alt="User" className="w-full h-full object-cover opacity-90 group-hover:opacity-100" />
               </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-gray-900/95 backdrop-blur-lg border-t border-gray-800 pb-safe">
        <div className="grid grid-cols-3 h-16">
          <button onClick={() => scrollToSection('cases')} className={`flex flex-col items-center justify-center gap-1 transition-colors ${activeTab === 'cases' ? 'text-brand-400' : 'text-gray-500'}`}>
            <span className="text-[10px] font-medium">案例</span>
          </button>
          <button onClick={() => scrollToSection('team')} className={`flex flex-col items-center justify-center gap-1 transition-colors ${activeTab === 'team' ? 'text-brand-400' : 'text-gray-500'}`}>
            <span className="text-[10px] font-medium">团队</span>
          </button>
          <button onClick={() => scrollToSection('estimate')} className={`flex flex-col items-center justify-center gap-1 transition-colors ${activeTab === 'estimate' ? 'text-brand-400' : 'text-gray-500'}`}>
            <span className="text-[10px] font-medium">估算</span>
          </button>
        </div>
      </div>

      {/* HERO SECTION: Flowing Light & Interactive */}
      <header 
        className="relative min-h-[700px] flex flex-col justify-center items-center overflow-hidden px-6 pt-20"
        onMouseMove={handleMouseMove}
      >
        
        {/* Animated Background Layers with Mouse Parallax */}
        <div className="absolute inset-0 z-0 bg-black pointer-events-none">
          {/* Main Blue/Purple Flow */}
          <div 
            className="absolute top-[-20%] left-[-10%] w-[120%] h-[120%] bg-gradient-to-br from-blue-600/30 via-purple-600/20 to-transparent blur-[120px] rounded-full animate-flow-slow opacity-60 mix-blend-screen transition-transform duration-1000 ease-out"
            style={{ transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)` }}
          />
          
          {/* Secondary Cyan Flow */}
          <div 
            className="absolute bottom-[-10%] right-[-20%] w-[80%] h-[80%] bg-gradient-to-t from-cyan-500/20 via-blue-800/20 to-transparent blur-[100px] rounded-full animate-float opacity-50 mix-blend-screen transition-transform duration-1000 ease-out delay-100"
            style={{ transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)` }}
          />
          
          {/* Sharp Light Streaks */}
          <div 
            className="absolute top-1/4 left-0 w-full h-[500px] bg-gradient-to-r from-transparent via-blue-500/10 to-transparent blur-[60px] transform -rotate-12 scale-150 transition-transform duration-1000 ease-out delay-200"
             style={{ transform: `translate(${mousePosition.x * -10}px, ${mousePosition.y * 10}px) rotate(-12deg)` }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
          
          <h2 className="text-xs md:text-sm font-bold tracking-[0.3em] text-gray-400 uppercase mb-6 animate-fade-in">
            Digital Engine UED Studio
          </h2>
          
          <h1 className="text-4xl md:text-7xl font-bold text-white mb-10 leading-[1.1] tracking-tight drop-shadow-2xl animate-fade-in-up">
            Design Driven, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-white to-blue-200">
              Digital Future
            </span>
          </h1>

          {/* Glass Search Bar */}
          <div className="w-full max-w-lg relative group animate-fade-in-up delay-100">
            <form onSubmit={handleSearch} className="relative z-20">
              <div className="glass-input rounded-full p-1.5 flex items-center transition-all duration-300 relative overflow-hidden group/input">
                <div className="pl-4 text-gray-400">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input 
                  type="text" 
                  placeholder="搜索案例或设计师 (如: APP, B端, 张伟)..." 
                  className="w-full bg-transparent border-none text-white placeholder-gray-400 px-4 py-2.5 focus:ring-0 text-sm md:text-base focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button 
                  type="submit"
                  className="bg-white text-black rounded-full px-6 py-2.5 text-sm font-bold hover:bg-gray-200 transition-colors whitespace-nowrap"
                >
                  搜索
                </button>
                
                {/* Bottom Light-up Effect */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-transparent via-brand-400 to-transparent shadow-[0_0_10px_rgba(56,189,248,0.8)] group-focus-within/input:w-3/4 transition-all duration-500 ease-out rounded-full opacity-0 group-focus-within/input:opacity-100" />
              </div>
            </form>
            
            {/* Soft Back Glow */}
            <div className="absolute inset-0 bg-brand-500/10 blur-xl rounded-full -z-10 group-focus-within:bg-brand-400/20 transition-all duration-500 opacity-0 group-hover:opacity-100" />
          </div>
        </div>
      </header>

      {/* Case Study Section */}
      <section id="cases" className="py-12 md:py-24 relative overflow-hidden scroll-mt-20 bg-brand-darker">
        <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">精选案例</h2>
          <p className="text-sm md:text-base text-gray-400">点击卡片查看项目详情</p>
        </div>
        
        {/* Featured Cases: Stack */}
        <CaseStack projects={projects} onProjectClick={handleProjectClick} />
        
        {/* More Cases Section */}
        <div className="max-w-7xl mx-auto px-6 mt-16 md:mt-24">
            <div className="flex items-center gap-4 mb-8">
                <h3 className="text-xl font-bold text-gray-200">更多案例</h3>
                <div className="h-px bg-gray-800 flex-1"></div>
            </div>
            <MoreCaseGrid projects={moreProjects} onProjectClick={handleProjectClick} />
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-12 md:py-24 bg-brand-dark/50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="mb-8 md:mb-16 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 md:mb-4">设计专家</h2>
            <p className="text-sm md:text-base text-gray-400 max-w-xl mx-auto md:mx-0">
              我们的团队由资深UI设计师、交互专家和视觉艺术家组成。
            </p>
          </div>
          <TeamGrid designers={designers} />
        </div>
      </section>

      {/* Estimation Section */}
      <section id="estimate" className="py-12 md:py-24 relative scroll-mt-10 bg-brand-darker">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-900/10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="mb-8 md:mb-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 md:mb-4">项目估算</h2>
            <p className="text-sm md:text-base text-gray-400 px-4">
              输入您的需求，AI 将为您生成专业的工期排期表。
            </p>
          </div>
          <EstimationForm designers={designers} />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 md:py-12 text-center text-gray-500 text-xs md:text-sm mb-16 md:mb-0">
        <div className="max-w-7xl mx-auto px-6">
          <p>&copy; 2024 Digital Engine UED Team. All rights reserved.</p>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <Modal 
        isOpen={!!selectedProject} 
        onClose={closeModal}
        dmoreLink={selectedProject?.dmoreLink || '#'}
        liveLink={selectedProject?.liveLink || '#'}
      >
        {selectedProject && (
          <div>
            <div className="h-48 md:h-80 w-full overflow-hidden relative">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-80 md:hidden" />
              <div className="absolute bottom-4 left-4 md:hidden">
                 <h2 className="text-2xl font-bold text-white">{selectedProject.title}</h2>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <div className="hidden md:flex items-center justify-between mb-4">
                <h2 className="text-3xl font-bold text-white">{selectedProject.title}</h2>
                <div className="flex gap-2">
                  {selectedProject.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-brand-900/50 text-brand-300 border border-brand-500/30 rounded-full text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Mobile Tags */}
              <div className="flex gap-2 mb-4 md:hidden flex-wrap">
                  {selectedProject.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-brand-900/50 text-brand-300 border border-brand-500/30 rounded-full text-[10px]">
                      {tag}
                    </span>
                  ))}
              </div>
              
              <p className="text-sm md:text-lg text-gray-300 mb-6 leading-relaxed">
                {selectedProject.fullDetails}
              </p>

              <div className="border-t border-gray-700 pt-6">
                <h4 className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">参与设计师</h4>
                <div className="flex flex-wrap gap-3 md:gap-4">
                  {selectedProject.teamIds.map(id => {
                    const member = designers.find(d => d.id === id);
                    if (!member) return null;
                    return (
                      <div key={id} className="flex items-center gap-2 md:gap-3 bg-gray-800 p-2 pr-4 rounded-full">
                        <img src={member.avatar} alt={member.name} className="w-8 h-8 md:w-10 md:h-10 rounded-full" />
                        <div>
                          <p className="text-white text-xs md:text-sm font-medium">{member.name}</p>
                          <p className="text-gray-500 text-[10px] md:text-xs">{member.role}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default App;