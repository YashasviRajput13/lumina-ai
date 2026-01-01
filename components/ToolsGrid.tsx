
import React from 'react';
import { ExternalLink, Brain, Code, Palette, Settings, Cpu, Zap } from 'lucide-react';

interface ToolLink {
  name: string;
  url: string;
  tag: string;
}

interface ToolColumn {
  title: string;
  icon: React.ReactNode;
  color: string;
  tools: ToolLink[];
}

const TOOL_COLUMNS: ToolColumn[] = [
  {
    title: 'Foundations & LLMs',
    icon: <Brain className="w-4 h-4" />,
    color: 'bg-blue-500/10 text-blue-400',
    tools: [
      { name: 'OpenAI GPT-4o', url: 'https://openai.com/gpt-4', tag: 'Text/Vision' },
      { name: 'Google Gemini', url: 'https://aistudio.google.com', tag: 'Long Context' },
      { name: 'Claude 3.5', url: 'https://claude.ai', tag: 'Reasoning' },
      { name: 'Perplexity AI', url: 'https://perplexity.ai', tag: 'AI Search' },
      { name: 'Meta LLaMA', url: 'https://llama.meta.com', tag: 'Open Source' },
      { name: 'Mistral AI', url: 'https://mistral.ai', tag: 'Efficiency' },
      { name: 'Grok (xAI)', url: 'https://x.ai', tag: 'Real-time' },
      { name: 'Cohere', url: 'https://cohere.com', tag: 'Enterprise' },
      { name: 'Groq', url: 'https://groq.com', tag: 'Fast Inference' },
      { name: 'Hugging Face', url: 'https://huggingface.co', tag: 'Model Hub' },
      { name: 'Vertex AI', url: 'https://cloud.google.com/vertex-ai', tag: 'Cloud Platform' },
      { name: 'AWS Bedrock', url: 'https://aws.amazon.com/bedrock', tag: 'Managed LLM' }
    ]
  },
  {
    title: 'Developer & RAG',
    icon: <Code className="w-4 h-4" />,
    color: 'bg-emerald-500/10 text-emerald-400',
    tools: [
      { name: 'GitHub Copilot', url: 'https://github.com/features/copilot', tag: 'Coding' },
      { name: 'Cursor IDE', url: 'https://cursor.com', tag: 'AI Editor' },
      { name: 'LangChain', url: 'https://langchain.com', tag: 'Framework' },
      { name: 'LlamaIndex', url: 'https://llamaindex.ai', tag: 'Data RAG' },
      { name: 'Pinecone', url: 'https://pinecone.io', tag: 'Vector DB' },
      { name: 'Supabase', url: 'https://supabase.com', tag: 'Backend/Vector' },
      { name: 'Vercel AI SDK', url: 'https://sdk.vercel.ai', tag: 'React/Next' },
      { name: 'Replicate', url: 'https://replicate.com', tag: 'API Inference' },
      { name: 'Warp', url: 'https://warp.dev', tag: 'AI Terminal' },
      { name: 'ChromaDB', url: 'https://trychroma.com', tag: 'Local Vector' },
      { name: 'Codeium', url: 'https://codeium.com', tag: 'Free Coding' },
      { name: 'Tabnine', url: 'https://tabnine.com', tag: 'Autocomplete' }
    ]
  },
  {
    title: 'Creative & Audio',
    icon: <Palette className="w-4 h-4" />,
    color: 'bg-purple-500/10 text-purple-400',
    tools: [
      { name: 'Midjourney', url: 'https://midjourney.com', tag: 'Images' },
      { name: 'ElevenLabs', url: 'https://elevenlabs.io', tag: 'Voice Gen' },
      { name: 'Stable Diffusion', url: 'https://stability.ai', tag: 'Open Image' },
      { name: 'Runway Gen-3', url: 'https://runwayml.com', tag: 'Video' },
      { name: 'Leonardo.ai', url: 'https://leonardo.ai', tag: 'Art/Studio' },
      { name: 'Pika Art', url: 'https://pika.art', tag: 'Video Motion' },
      { name: 'HeyGen', url: 'https://heygen.com', tag: 'AI Avatars' },
      { name: 'Magnific AI', url: 'https://magnific.ai', tag: 'Upscaling' },
      { name: 'DALL·E 3', url: 'https://openai.com/dall-e-3', tag: 'Simple UI' },
      { name: 'Udio', url: 'https://udio.com', tag: 'Music' },
      { name: 'Whisper', url: 'https://openai.com/research/whisper', tag: 'Audio to Text' },
      { name: 'Suno', url: 'https://suno.com', tag: 'AI Songwriting' }
    ]
  },
  {
    title: 'Agents & MLOps',
    icon: <Settings className="w-4 h-4" />,
    color: 'bg-rose-500/10 text-rose-400',
    tools: [
      { name: 'CrewAI', url: 'https://crewai.com', tag: 'Orchestration' },
      { name: 'Zapier AI', url: 'https://zapier.com/ai', tag: 'Automation' },
      { name: 'LangSmith', url: 'https://smith.langchain.com', tag: 'Debugging' },
      { name: 'Langfuse', url: 'https://langfuse.com', tag: 'Observability' },
      { name: 'AgentGPT', url: 'https://agentgpt.reworkd.ai', tag: 'Browser Agents' },
      { name: 'Fireworks AI', url: 'https://fireworks.ai', tag: 'Fast Inference' },
      { name: 'MLflow', url: 'https://mlflow.org', tag: 'Lifecycle' },
      { name: 'Weights & Biases', url: 'https://wandb.ai', tag: 'Experiment' },
      { name: 'PromptLayer', url: 'https://promptlayer.com', tag: 'Management' },
      { name: 'BentoML', url: 'https://bentoml.com', tag: 'Deployment' },
      { name: 'DeepEval', url: 'https://confident-ai.com', tag: 'Evaluation' },
      { name: 'AutoGPT', url: 'https://autogpt.net', tag: 'Autonomous' }
    ]
  }
];

export const ToolsGrid: React.FC = () => {
  return (
    <section id="tools" className="py-24 px-6 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 text-white leading-[0.9]">
              THE COMPLETE <br/><span className="gradient-text">AI DIRECTORY.</span>
            </h2>
            <p className="text-slate-400 text-lg font-medium leading-relaxed">
              Curated access to 48+ industry-standard AI tools. Launch model hubs, coding environments, creative engines, and deployment frameworks directly from your terminal.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 px-6 py-3 glass rounded-full border-blue-500/30 text-blue-400 font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-blue-500/10">
              <Cpu className="w-3.5 h-3.5" />
              Live Infrastructure
            </div>
            <div className="flex items-center gap-2 px-6 py-3 glass rounded-full border-emerald-500/30 text-emerald-400 font-bold text-[10px] uppercase tracking-widest">
              <Zap className="w-3.5 h-3.5" />
              Direct Launch Active
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOOL_COLUMNS.map((column) => (
            <div key={column.title} className="flex flex-col">
              <div className="flex items-center gap-3 mb-8 px-2">
                <div className={`p-2.5 rounded-xl ${column.color}`}>
                  {column.icon}
                </div>
                <h3 className="text-xs font-black uppercase tracking-[0.25em] text-white/90">{column.title}</h3>
              </div>

              <div className="space-y-3">
                {column.tools.map((tool) => (
                  <a
                    key={tool.name}
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col p-5 rounded-3xl glass border-white/5 hover:border-blue-500/40 transition-all card-hover bg-slate-900/10"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-bold text-sm text-white group-hover:text-blue-400 transition-colors">{tool.name}</span>
                      <div className="p-1.5 rounded-lg bg-white/0 group-hover:bg-blue-500/10 transition-colors">
                        <ExternalLink className="w-3.5 h-3.5 text-slate-600 group-hover:text-blue-400" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 px-2 py-0.5 rounded-md bg-white/5 border border-white/5">
                        {tool.tag}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
