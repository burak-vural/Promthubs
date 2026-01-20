
import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User } from '../types';

interface NavbarProps {
  user: User | null;
}

const Navbar: React.FC<NavbarProps> = ({ user }) => {
  const [lang, setLang] = useState('EN');
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const languages = [
    { code: 'EN', label: 'English', flag: '🇺🇸' },
    { code: 'TR', label: 'Türkçe', flag: '🇹🇷' },
    { code: 'FR', label: 'Français', flag: '🇫🇷' },
    { code: 'DE', label: 'Deutsch', flag: '🇩🇪' },
  ];

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Handle click outside for language dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle Escape key to close mobile menu
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const NavLinks = () => (
    <>
      <Link to="/" className="hover:text-black transition-colors">Home</Link>
      <Link to="/explore" className="hover:text-black transition-colors">Explore</Link>
      <Link to="/categories" className="hover:text-black transition-colors">Categories</Link>
      <Link to="/models" className="hover:text-black transition-colors">AI Models</Link>
      <Link to="/articles" className="hover:text-black transition-colors">Articles</Link>
    </>
  );

  return (
    <nav className="sticky top-0 z-[100] px-4 md:px-6 py-4 flex justify-center">
      <div className="w-full max-w-7xl glass rounded-full px-4 md:px-8 py-3 flex items-center justify-between shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group shrink-0 relative z-[110]">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center font-bold text-white shadow-lg group-hover:scale-110 transition-transform">
            P
          </div>
          <span className="text-lg md:text-xl font-bold tracking-tight text-slate-900">Prompthubs</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-500">
          <NavLinks />
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2 md:gap-4 relative z-[110]">
          <div className="relative hidden md:block" ref={dropdownRef}>
            <button 
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-2 bg-black/5 px-3 py-1.5 rounded-full text-xs font-bold hover:bg-black/10 transition-colors text-slate-800"
            >
              <span>{languages.find(l => l.code === lang)?.flag}</span>
              <span>{lang}</span>
              <svg className={`w-3 h-3 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path></svg>
            </button>

            {isLangOpen && (
              <div className="absolute top-full right-0 mt-3 w-40 glass rounded-2xl p-2 shadow-2xl animate-in fade-in zoom-in duration-200 origin-top-right border-white/50">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLang(l.code);
                      setIsLangOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium transition-colors ${lang === l.code ? 'bg-black text-white' : 'text-slate-600 hover:bg-black/5'}`}
                  >
                    <span>{l.flag}</span>
                    <span>{l.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {user ? (
            <Link to="/profile" className="flex items-center gap-2 md:gap-3 bg-black/5 py-1 px-1 pr-3 md:pr-4 rounded-full hover:bg-black/10 transition-colors border border-black/5">
              <img src={user.avatar} alt={user.name} className="w-7 h-7 md:w-8 md:h-8 rounded-full shadow-sm" />
              <span className="text-xs md:text-sm font-semibold text-slate-800 hidden sm:inline">{user.name.split(' ')[0]}</span>
            </Link>
          ) : (
            <Link to="/login" className="bg-black text-white px-4 md:px-6 py-2 rounded-full font-bold text-xs md:text-sm hover:opacity-80 transition-opacity shadow-lg shadow-black/10">
              Sign In
            </Link>
          )}

          {/* Toggle Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 bg-black/5 rounded-full transition-colors active:bg-black/10"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <div className={`w-5 h-0.5 bg-black transition-all duration-300 transform ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
            <div className={`w-5 h-0.5 bg-black transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}></div>
            <div className={`w-5 h-0.5 bg-black transition-all duration-300 transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <>
          {/* Transparent backdrop for "click anywhere to close" */}
          <div 
            className="fixed inset-0 z-[80] bg-black/10 backdrop-blur-sm cursor-pointer lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          <div className="fixed inset-x-0 top-0 z-[90] lg:hidden bg-white/95 backdrop-blur-2xl shadow-2xl animate-in fade-in slide-in-from-top duration-500 rounded-b-[3rem]">
            <div className="flex flex-col h-auto pt-28 px-8 pb-12">
              <div className="flex flex-col gap-6 text-3xl font-black text-slate-900 mb-12">
                <NavLinks />
              </div>
              
              <div className="border-t border-black/5 pt-8">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4">Select Environment</p>
                <div className="grid grid-cols-2 gap-3">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex items-center gap-3 px-4 py-4 rounded-2xl text-sm font-bold transition-all active:scale-95 ${lang === l.code ? 'bg-black text-white shadow-xl shadow-black/20' : 'bg-black/5 text-slate-600'}`}
                    >
                      <span>{l.flag}</span>
                      <span>{l.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Explicit Close Hint */}
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-12 text-center text-[10px] font-black uppercase tracking-[0.5em] text-slate-300 hover:text-slate-500 transition-colors"
              >
                — Tap anywhere to return —
              </button>
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;
