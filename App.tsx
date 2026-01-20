
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import StarBackground from './components/StarBackground';
import Home from './pages/Home';
import PromptDetail from './pages/PromptDetail';
import Profile from './pages/Profile';
import { MOCK_USER } from './constants';

const AnnouncementBanner: React.FC = () => {
  const announcements = [
    "🚀 New Gemini 2.0 Flash Models Integrated!",
    "🔥 Trending Category of the Week: Image Generation",
    "✨ Prompthubs Community Reaches 50,000 Members!",
    "📚 New Article: The Future of Prompt Engineering is Live",
    "🎯 Sector-Specific Prompt Packs Updated",
    "💎 Exclusive AI Model Access for Premium Members"
  ];

  return (
    <div className="relative z-20 w-full overflow-hidden bg-amber-50/50 border-y border-amber-200/30 py-2">
      <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
        {/* Render twice for seamless loop */}
        {[...announcements, ...announcements].map((text, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <span className="text-[10px] font-black text-amber-800 uppercase tracking-[0.2em]">
              {text}
            </span>
            <span className="w-1.5 h-1.5 bg-amber-300 rounded-full"></span>
          </div>
        ))}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [user, setUser] = useState(MOCK_USER);

  return (
    <Router>
      <div className="min-h-screen relative text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        <StarBackground />
        <Navbar user={user} />
        
        {/* Scrolling Announcement Banner */}
        <AnnouncementBanner />
        
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/prompt/:id" element={<PromptDetail />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/explore" element={<Home />} />
            <Route path="/categories" element={<Home />} />
            <Route path="/models" element={<div className="flex items-center justify-center h-[80vh] font-black text-2xl text-slate-300">AI Models (Locked)</div>} />
            <Route path="/articles" element={<Home />} />
            <Route path="/login" element={<div className="flex items-center justify-center h-[80vh] font-black text-2xl text-slate-300">Identity Verification</div>} />
          </Routes>
        </main>

        <footer className="relative z-10 py-24 px-6 border-t border-black/5 mt-20">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
            <div className="max-w-xs">
               <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center font-bold text-white shadow-lg">
                    P
                  </div>
                  <span className="text-xl font-black tracking-tight text-slate-900">Prompthubs</span>
                </div>
                <p className="text-slate-500 font-medium leading-relaxed mb-6">
                  The primary nexus for human-AI collaboration. Exploring the boundaries of generative intelligence across the digital cosmos.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:text-black hover:bg-slate-200 transition-all">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:text-black hover:bg-slate-200 transition-all">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.6.11.819-.26.819-.578 0-.284-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.93 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12"/></svg>
                  </a>
                </div>
            </div>
            
            <div className="flex gap-12 sm:gap-24 flex-wrap flex-grow justify-between">
              <div className="space-y-6">
                <h4 className="font-black text-slate-900 text-sm uppercase tracking-widest">Network</h4>
                <div className="flex flex-col gap-4 text-sm text-slate-500 font-bold">
                  <Link to="/explore" className="hover:text-black transition-colors">Satellite Hub</Link>
                  <Link to="/categories" className="hover:text-black transition-colors">Taxonomy</Link>
                  <Link to="/models" className="hover:text-black transition-colors">Neural Core</Link>
                  <Link to="/articles" className="hover:text-black transition-colors">The Lab</Link>
                </div>
              </div>
              <div className="space-y-6">
                <h4 className="font-black text-slate-900 text-sm uppercase tracking-widest">Protocol</h4>
                <div className="flex flex-col gap-4 text-sm text-slate-500 font-bold">
                  <a href="#" className="hover:text-black transition-colors">Telemetry</a>
                  <a href="#" className="hover:text-black transition-colors">Broadcast</a>
                  <a href="#" className="hover:text-black transition-colors">Interface API</a>
                  <a href="#" className="hover:text-black transition-colors">Operations</a>
                </div>
              </div>
              <div className="space-y-8 min-w-[200px]">
                <div>
                  <h4 className="font-black text-slate-900 text-sm uppercase tracking-widest mb-6">Fuel the Engine</h4>
                  <p className="text-slate-500 text-xs font-bold leading-relaxed mb-6">
                    Help us maintain the infrastructure and keep the galaxy expanding.
                  </p>
                  <div className="flex flex-col gap-3">
                    <button className="flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:opacity-80 transition-all shadow-xl shadow-black/10">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path></svg>
                      Donate
                    </button>
                    <button className="flex items-center justify-center gap-2 bg-white text-slate-900 border border-black/5 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"></path></svg>
                      Sponsor
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-black/5 text-center text-[10px] text-slate-400 font-black uppercase tracking-[0.4em]">
            © 2024 Prompthubs Protocol. Deep Space Encryption Active.
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
