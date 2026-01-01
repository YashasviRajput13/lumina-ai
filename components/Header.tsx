
import React, { useState, useEffect } from 'react';
import { Menu, X, Hexagon, ExternalLink, Star } from 'lucide-react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleReviewClick = () => {
    const subject = encodeURIComponent("Lumina AI Hub - User Review");
    const body = encodeURIComponent("Hello,\n\nI would like to provide some feedback on Lumina AI:\n\n");
    window.location.href = `mailto:ryashasvi77@gmail.com?subject=${subject}&body=${body}`;
  };

  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-8'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex justify-between items-center px-6 h-16 transition-all duration-300 rounded-[1.5rem] border ${scrolled ? 'bg-black/40 backdrop-blur-xl border-white/10 shadow-2xl' : 'bg-white/5 backdrop-blur-md border-white/5'}`}>
          {/* Refined Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 bg-blue-500 blur-lg opacity-20 group-hover:opacity-60 transition-opacity"></div>
              <Hexagon className="w-8 h-8 text-blue-500 relative z-10 fill-blue-500/10 group-hover:rotate-90 transition-transform duration-500" />
              <div className="absolute w-2 h-2 bg-white rounded-full z-20 group-hover:scale-125 transition-transform"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter text-white leading-none">LUMINA</span>
              <span className="text-[8px] font-black tracking-[0.4em] text-blue-500 leading-none mt-1">CORE HUB</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-10">
            <a 
              href="#tools" 
              onClick={(e) => smoothScroll(e, 'tools')}
              className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-blue-400 transition-colors relative group/link"
            >
              Tool Matrix
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-blue-500 transition-all group-hover/link:w-full"></span>
            </a>
            <a 
              href="#free-tool" 
              onClick={(e) => smoothScroll(e, 'free-tool')}
              className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-blue-400 transition-colors relative group/link"
            >
              Free Gen
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-blue-500 transition-all group-hover/link:w-full"></span>
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-blue-400 transition-colors"
            >
              Github <ExternalLink className="w-3 h-3" />
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
             <button 
              onClick={handleReviewClick}
              className="hidden lg:flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-colors group/review"
             >
               <Star className="w-3 h-3 text-blue-500 group-hover/review:animate-spin" />
               Review
             </button>
             <a 
               href="#tools"
               onClick={(e) => smoothScroll(e, 'tools')}
               className="px-7 py-3 text-[10px] font-black uppercase tracking-[0.2em] bg-blue-600 hover:bg-white hover:text-black rounded-xl transition-all glow-button shadow-xl shadow-blue-600/20"
             >
               Access All
             </a>
             <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
               {isOpen ? <X /> : <Menu />}
             </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden mt-4 px-6">
          <div className="glass rounded-[2rem] p-8 flex flex-col gap-6 animate-in slide-in-from-top-4 duration-300">
            <a href="#tools" className="text-xl font-black uppercase tracking-tighter" onClick={(e) => smoothScroll(e, 'tools')}>Directory</a>
            <a href="#free-tool" className="text-xl font-black uppercase tracking-tighter" onClick={(e) => smoothScroll(e, 'free-tool')}>Free Gen</a>
            <button 
              onClick={() => {
                handleReviewClick();
                setIsOpen(false);
              }}
              className="text-xl font-black uppercase tracking-tighter text-blue-400 text-left"
            >
              Send Review
            </button>
            <hr className="border-white/5"/>
            <a 
              href="#tools" 
              onClick={(e) => smoothScroll(e, 'tools')}
              className="w-full py-5 bg-blue-600 rounded-2xl font-black uppercase tracking-widest text-sm text-center"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
