
import React, { useState } from 'react';
import { MOCK_PROMPTS, CATEGORIES, MOCK_ARTICLES, AI_MODELS, MOCK_EDUCATION } from '../constants';
import PromptCard from '../components/PromptCard';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredRecentlyAdded = [...MOCK_PROMPTS]
    .reverse()
    .filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .slice(0, 4);

  const heroCategories = CATEGORIES.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
      {/* Hero Section */}
      <section className="pt-20 pb-16 text-center">
        <div className="inline-block bg-black/5 px-4 py-1.5 rounded-full border border-black/5 mb-6">
          <span className="text-xs font-black tracking-[0.2em] uppercase text-blue-600">Forge the Future</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-slate-900">
          Find the Perfect <br />
          <span className="text-gradient">AI Spark.</span>
        </h1>
        <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
          The galaxy's most curated collection of prompts for LLMs, image generation, and workflow automation.
        </p>

        {/* Featured Categories Grid */}
        <div className="max-w-xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10">
          {heroCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-3 rounded-2xl text-xs font-bold transition-all border ${
                selectedCategory === cat 
                ? 'bg-black text-white scale-105 shadow-xl shadow-black/20 border-black' 
                : 'bg-white text-slate-600 hover:text-black hover:bg-black/5 border-black/5 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
          <Link 
            to="/categories" 
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100 hover:bg-blue-100 transition-all shadow-sm"
          >
            View All
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full blur-xl opacity-50 group-focus-within:opacity-100 transition duration-500"></div>
          <div className="relative flex items-center bg-white rounded-full px-6 py-4 border border-black/10 shadow-lg">
            <svg className="w-6 h-6 text-slate-400 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            <input 
              type="text" 
              placeholder="Search for prompts, sectors, or tasks..." 
              className="bg-transparent border-none outline-none text-slate-900 w-full text-lg placeholder:text-slate-400 font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Discovery Hub */}
      <section className="mb-24 py-16 bg-black/[0.01] -mx-6 px-6 border-y border-black/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* List 1: Top 5 Prompts */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <h3 className="text-xl font-black text-slate-900">Top 5 Prompts</h3>
            </div>
            <div className="space-y-4">
              {MOCK_PROMPTS.slice(0, 5).map((p, i) => (
                <Link key={p.id} to={`/prompt/${p.id}`} className="flex items-center gap-4 group">
                  <span className="text-2xl font-black text-slate-200 group-hover:text-blue-500 transition-colors w-8 text-center">
                    {i + 1}
                  </span>
                  <div className="flex-grow">
                    <p className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-1">{p.title}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{p.category}</p>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">{(p.likes / 100).toFixed(1)}k</span>
                </Link>
              ))}
            </div>
          </div>

          {/* List 2: Popular AI Models */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <h3 className="text-xl font-black text-slate-900">Top 5 Models</h3>
            </div>
            <div className="space-y-4">
              {AI_MODELS.slice(0, 5).map((model, i) => (
                <div key={model.name} className="flex items-center gap-4 cursor-pointer hover:bg-black/5 p-1 rounded-xl transition-colors group">
                  <span className="text-2xl font-black text-slate-200 group-hover:text-purple-500 transition-colors w-8 text-center">
                    {i + 1}
                  </span>
                  <span className="text-lg">{model.icon}</span>
                  <div>
                    <p className="text-sm font-bold text-slate-800 group-hover:text-black">{model.name}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-black">{model.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* List 3: Popular Categories */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-2xl bg-pink-100 flex items-center justify-center text-pink-600 shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
              </div>
              <h3 className="text-xl font-black text-slate-900">Top 5 Topics</h3>
            </div>
            <div className="space-y-4">
              {CATEGORIES.slice(0, 5).map((cat, i) => (
                <div key={cat} onClick={() => setSelectedCategory(cat)} className="flex items-center gap-4 cursor-pointer hover:bg-black/5 p-1 rounded-xl transition-colors group">
                  <span className="text-2xl font-black text-slate-200 group-hover:text-pink-500 transition-colors w-8 text-center">
                    {i + 1}
                  </span>
                  <div className="flex-grow">
                    <p className="text-sm font-bold text-slate-800 group-hover:text-pink-600">{cat}</p>
                    <div className="w-full bg-slate-100 h-1.5 mt-1 rounded-full overflow-hidden">
                       <div className="bg-pink-500/30 h-full" style={{width: `${100 - i * 15}%`}}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Recently Added Section */}
      <section className="mb-20">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-black text-slate-900">Recently Added</h2>
            <p className="text-slate-500 mt-1 font-medium">Freshly forged prompts from our community.</p>
          </div>
          <button className="text-blue-600 text-sm font-black hover:underline uppercase tracking-widest">Explore All</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredRecentlyAdded.length > 0 ? (
            filteredRecentlyAdded.map(prompt => (
              <PromptCard key={prompt.id} prompt={prompt} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center bg-white rounded-[3rem] border border-black/5 shadow-sm">
              <p className="text-slate-400 font-medium">No prompts found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Articles Section */}
      <section className="mb-20">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-black text-slate-900">Prompt Science</h2>
            <p className="text-slate-500 mt-1 font-medium">In-depth guides and AI news to power up your results.</p>
          </div>
          <Link to="/articles" className="group flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-black/10">
            View All Articles
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </Link>
        </div>

        {/* Featured Articles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Main Feature */}
          <Link to="/articles" className="lg:col-span-7 group cursor-pointer relative block">
            <div className="relative h-[450px] rounded-[3rem] overflow-hidden border border-black/5 shadow-xl">
              <img src={MOCK_ARTICLES[0].image} alt={MOCK_ARTICLES[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-4 block">Headliner • {MOCK_ARTICLES[0].date}</span>
                <h3 className="text-4xl font-black text-white leading-tight mb-4 group-hover:text-blue-200 transition-colors">{MOCK_ARTICLES[0].title}</h3>
                <p className="text-slate-300 text-lg line-clamp-2 max-w-xl font-medium mb-6">{MOCK_ARTICLES[0].excerpt}</p>
                <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full text-white text-xs font-black uppercase tracking-widest group-hover:bg-white/20 transition-all">
                  Read Article
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                </div>
              </div>
            </div>
          </Link>

          {/* Secondary Features */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {MOCK_ARTICLES.slice(1, 3).map(article => (
              <Link key={article.id} to="/articles" className="flex-1 bg-white rounded-[2.5rem] p-6 flex flex-col justify-end group cursor-pointer relative overflow-hidden border border-black/5 shadow-sm">
                <img src={article.image} alt={article.title} className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:scale-110 group-hover:opacity-20 transition-all duration-1000" />
                <div className="relative z-10">
                  <span className="text-[10px] font-black uppercase tracking-widest text-purple-600 mb-2 block">{article.author}</span>
                  <h4 className="text-xl font-black text-slate-900 mb-2 leading-tight group-hover:text-purple-700 transition-colors">{article.title}</h4>
                  <p className="text-slate-500 text-sm line-clamp-2 font-medium mb-4">{article.excerpt}</p>
                  <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Read More <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path></svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Small Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOCK_ARTICLES.slice(3).map(article => (
            <Link key={article.id} to="/articles" className="bg-white rounded-[2.5rem] overflow-hidden border border-black/5 hover:bg-slate-50 transition-all group cursor-pointer shadow-sm flex flex-col">
              <div className="h-40 overflow-hidden">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-[10px] font-black uppercase tracking-widest text-pink-600 mb-2 block">{article.date}</span>
                <h5 className="text-lg font-black text-slate-900 mb-2 line-clamp-1">{article.title}</h5>
                <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed font-medium flex-grow">{article.excerpt}</p>
                <div className="mt-6 pt-4 border-t border-black/5 flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-black transition-colors">Read Full Story</span>
                  <svg className="w-4 h-4 text-slate-300 group-hover:text-black group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Education Section - Bento Grid */}
      <section className="mb-20">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">AI Education</h2>
            <p className="text-slate-500 mt-1 font-medium">Master the machine with curated learning paths.</p>
          </div>
          <Link to="/education" className="flex items-center gap-2 text-blue-600 text-xs font-black uppercase tracking-widest hover:underline transition-all">
            View All Academy
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-auto md:h-[600px]">
          {/* Featured Course: Bento Large */}
          <div className="md:col-span-2 group relative rounded-[3rem] overflow-hidden shadow-2xl bg-indigo-900 border border-white/10">
             <img src={MOCK_EDUCATION[0].image} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000" />
             <div className="absolute inset-0 bg-gradient-to-t from-indigo-950 via-indigo-950/20 to-transparent"></div>
             <div className="relative z-10 h-full p-10 flex flex-col justify-end">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-white/10 backdrop-blur-md text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-white/20">{MOCK_EDUCATION[0].type}</span>
                  <span className="text-indigo-200 text-xs font-bold">{MOCK_EDUCATION[0].duration} • {MOCK_EDUCATION[0].level}</span>
                </div>
                <h3 className="text-4xl font-black text-white mb-4 leading-tight">{MOCK_EDUCATION[0].title}</h3>
                <p className="text-indigo-100 text-lg font-medium mb-8 max-w-xl">{MOCK_EDUCATION[0].excerpt}</p>
                <Link to="/education" className="w-fit bg-white text-indigo-950 px-10 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">Start Module</Link>
             </div>
          </div>

          {/* Sidebar Bento Column */}
          <div className="flex flex-col gap-8">
            {MOCK_EDUCATION.slice(1, 3).map((item, idx) => (
              <div key={item.id} className="flex-1 bg-white rounded-[2.5rem] p-8 border border-black/5 shadow-sm group hover:border-blue-500/20 transition-all flex flex-col justify-between">
                <div>
                   <span className={`text-[10px] font-black uppercase tracking-widest mb-3 block ${idx === 0 ? 'text-blue-600' : 'text-purple-600'}`}>{item.type}</span>
                   <h4 className="text-xl font-black text-slate-900 mb-2 leading-tight">{item.title}</h4>
                   <p className="text-slate-500 text-sm font-medium line-clamp-2">{item.excerpt}</p>
                </div>
                <Link to="/education" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-black transition-colors">
                  Read More <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                </Link>
              </div>
            ))}
          </div>

          {/* Bottom Bento: Wide Resource */}
          <div className="md:col-span-3 bg-slate-900 rounded-[3rem] p-10 relative overflow-hidden group shadow-2xl border border-white/10">
             <div className="absolute top-0 right-0 p-12 opacity-10">
                <svg className="w-32 h-32 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
             </div>
             <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="max-w-2xl">
                   <span className="text-blue-400 text-[10px] font-black uppercase tracking-widest mb-2 block">Premium Track</span>
                   <h3 className="text-3xl font-black text-white mb-2 leading-tight">{MOCK_EDUCATION[3].title}</h3>
                   <p className="text-slate-400 font-medium">{MOCK_EDUCATION[3].excerpt}</p>
                </div>
                <Link to="/education" className="bg-blue-600 text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/40 shrink-0 text-center">Unlock Access</Link>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
