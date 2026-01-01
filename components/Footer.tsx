
import React from 'react';
import { Hexagon, Twitter, Instagram, Github, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-transparent pt-32 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Hexagon className="w-6 h-6 text-blue-500" />
              <span className="text-xl font-black tracking-tighter text-white uppercase">LUMINA<span className="text-blue-500">.</span></span>
            </div>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">
              The professional portal for the AI economy. Consolidating the fragmented landscape into a single high-performance workspace.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-6">Resources</h4>
            <ul className="space-y-4 text-xs font-bold text-slate-500">
              <li className="hover:text-blue-400 cursor-pointer flex items-center gap-1 transition-colors">Changelog <ArrowUpRight className="w-3 h-3"/></li>
              <li className="hover:text-blue-400 cursor-pointer flex items-center gap-1 transition-colors">Documentation <ArrowUpRight className="w-3 h-3"/></li>
              <li className="hover:text-blue-400 cursor-pointer flex items-center gap-1 transition-colors">Community Hub <ArrowUpRight className="w-3 h-3"/></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-6">Platform</h4>
            <ul className="space-y-4 text-xs font-bold text-slate-500">
              <li className="hover:text-blue-400 cursor-pointer transition-colors">API Keys</li>
              <li className="hover:text-blue-400 cursor-pointer transition-colors">Infrastructure</li>
              <li className="hover:text-blue-400 cursor-pointer transition-colors">Security</li>
            </ul>
          </div>
          <div className="flex flex-col items-end">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-6">Social Connect</h4>
            <div className="flex gap-6">
              <Twitter className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
              <Github className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between text-[10px] font-black uppercase tracking-[0.4em] text-slate-700">
          <span>© 2024 LUMINA AI TECHNOLOGIES</span>
          <div className="flex gap-10 mt-6 md:mt-0">
            <span className="hover:text-slate-500 cursor-pointer">Privacy Protocol</span>
            <span className="hover:text-slate-500 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
