
import React from 'react';
import { ArrowRight, Terminal } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-56 pb-32 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-blue-500/5 border border-blue-500/20 text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-10 shadow-inner">
          <Terminal className="w-3.5 h-3.5" />
          The Engineer's Choice
        </div>
        
        <h1 className="text-6xl md:text-9xl font-black mb-10 tracking-tighter leading-[0.85] text-white">
          UNIFIED <br />
          <span className="gradient-text">AI ENGINE.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-400 mb-14 max-w-3xl mx-auto font-medium leading-relaxed tracking-tight">
          The curated launchpad for the most critical AI infrastructure. From GPT-4 to Vector DBs—stop searching, start building.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="#tools" 
            className="w-full sm:w-auto px-12 py-6 bg-white text-black hover:scale-105 active:scale-95 rounded-3xl font-black text-lg uppercase tracking-widest flex items-center justify-center gap-3 transition-all shadow-2xl shadow-white/10 group"
          >
            Open Directory
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#free-tool"
            className="w-full sm:w-auto px-12 py-6 glass hover:bg-white/10 border border-white/10 rounded-3xl font-black text-lg uppercase tracking-widest flex items-center justify-center gap-2 transition-all text-white"
          >
            Built-in API
          </a>
        </div>
      </div>
      
      {/* Visual Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-blue-500/20 rounded-full animate-[ping_10s_linear_infinite]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-blue-500/10 rounded-full animate-[ping_15s_linear_infinite]"></div>
      </div>
    </section>
  );
};
