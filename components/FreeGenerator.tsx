
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Loader2, Download, RefreshCcw, Wand2 } from 'lucide-react';

export const FreeGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setGenerating(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: prompt }] },
        config: { imageConfig: { aspectRatio: "1:1" } },
      });
      
      let foundImage = false;
      const candidates = response.candidates || [];
      if (candidates.length > 0) {
        for (const part of candidates[0].content.parts) {
          if (part.inlineData) {
            setGeneratedImageUrl(`data:image/png;base64,${part.inlineData.data}`);
            foundImage = true;
            break;
          }
        }
      }
      
      if (!foundImage) throw new Error("The model did not return an image. Try a different prompt.");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <section id="free-tool" className="py-24 px-6 max-w-7xl mx-auto scroll-mt-32">
      <div className="glass rounded-[3rem] overflow-hidden p-8 md:p-16 border-blue-500/10 relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] pointer-events-none"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest">
              Built-in Creative Engine
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-none uppercase">
              GENERATE <br/><span className="text-blue-500">WITHOUT LIMITS.</span>
            </h2>
            <p className="text-slate-400 text-lg font-medium leading-relaxed">
              Experience Lumina's native generation power. Powered by the latest Gemini architecture, our built-in tool is free for all users to test concepts instantly.
            </p>
            
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl blur opacity-50"></div>
              <div className="relative bg-slate-950/80 rounded-3xl p-2 border border-white/10">
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="A cinematic shot of a neon-lit cyberpunk samurai standing in a rain-slicked Tokyo street, 8k resolution, volumetric lighting..."
                  className="w-full h-32 px-5 py-4 bg-transparent focus:outline-none transition-all resize-none text-white placeholder:text-slate-600 font-medium"
                />
                <div className="flex justify-between items-center px-4 pb-4">
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Powered by Gemini 2.5</span>
                  <button 
                    onClick={handleGenerate}
                    disabled={generating || !prompt.trim()}
                    className="px-8 py-3 bg-white text-black hover:bg-slate-200 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 transition-all glow-button shadow-xl shadow-white/5"
                  >
                    {generating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
                    {generating ? 'Dreaming...' : 'Generate'}
                  </button>
                </div>
              </div>
            </div>
            {error && <p className="text-rose-500 text-sm font-bold flex items-center gap-2 animate-pulse"><Sparkles className="w-4 h-4"/> {error}</p>}
          </div>

          <div className="relative aspect-square w-full">
            <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden glass border-white/10 flex items-center justify-center bg-black/40 shadow-inner group">
              {generatedImageUrl ? (
                <>
                  <img src={generatedImageUrl} alt="Generated" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button onClick={() => setGeneratedImageUrl(null)} className="p-4 bg-white/10 backdrop-blur-xl rounded-full hover:bg-white/20 transition-all border border-white/20"><RefreshCcw className="w-6 h-6 text-white"/></button>
                    <a href={generatedImageUrl} download="lumina-image.png" className="p-4 bg-blue-600 rounded-full hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/40"><Download className="w-6 h-6 text-white"/></a>
                  </div>
                </>
              ) : (
                <div className="text-center p-12">
                  <div className="w-20 h-20 bg-blue-500/5 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-blue-500/10">
                    <Sparkles className="w-10 h-10 text-slate-800" />
                  </div>
                  <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">Waiting for prompt...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
