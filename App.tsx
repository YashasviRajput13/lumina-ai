
import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ModelCards } from './components/ModelCards';
import { ToolsGrid } from './components/ToolsGrid';
import { Footer } from './components/Footer';
import { FreeGenerator } from './components/FreeGenerator';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      <Header />
      <main>
        {/* Core Experience */}
        <Hero />
        
        {/* Featured Section */}
        <section className="pb-16 px-6">
          <div className="max-w-7xl mx-auto mb-10">
             <div className="flex items-center gap-4">
                <span className="w-12 h-[1px] bg-blue-500/30"></span>
                <h2 className="text-sm font-black uppercase tracking-[0.3em] text-slate-500">Trending Now</h2>
             </div>
          </div>
          <ModelCards />
        </section>
        
        {/* Main Hub Directory */}
        <ToolsGrid />

        {/* Free Internal Tool */}
        <FreeGenerator />
      </main>

      {/* Simple Footer */}
      <Footer />
    </div>
  );
};

export default App;
