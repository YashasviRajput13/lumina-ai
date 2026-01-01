
import React from 'react';
import { ModelCardProps } from '../types';
import { ExternalLink } from 'lucide-react';

const MODELS: ModelCardProps[] = [
  {
    title: 'Midjourney',
    description: 'The world\'s most artistic AI image generator. Access via Discord or Web.',
    image: 'https://images.unsplash.com/photo-1675271591211-126ad94e495d?auto=format&fit=crop&q=80&w=600&h=400',
    tag: 'PRO',
    href: 'https://www.midjourney.com'
  },
  {
    title: 'Luma Dream Machine',
    description: 'Highly realistic AI videos from images or text in minutes.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600&h=400',
    tag: 'VIRAL',
    href: 'https://lumalabs.ai/dream-machine'
  },
  {
    title: 'ChatGPT Plus',
    description: 'The industry standard for conversation, coding, and multi-modal analysis.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=600&h=400',
    tag: 'SMART',
    href: 'https://chat.openai.com'
  },
  {
    title: 'Flux.1',
    description: 'The new king of open-source image generation. Unmatched detail.',
    image: 'https://images.unsplash.com/photo-1673187115862-4b2e8aff4bf1?auto=format&fit=crop&q=80&w=600&h=400',
    tag: 'NEW',
    href: 'https://blackforestlabs.ai'
  }
];

export const ModelCards: React.FC = () => {
  return (
    <section className="py-10 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MODELS.map((model) => (
          <a 
            key={model.title}
            href={model.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group glass rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all cursor-pointer block"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={model.image} 
                alt={model.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
              {model.tag && (
                <span className="absolute top-4 left-4 px-2 py-1 bg-white/10 backdrop-blur-md text-[10px] font-bold rounded-lg border border-white/10 uppercase">
                  {model.tag}
                </span>
              )}
              <div className="absolute bottom-4 right-4 p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="w-4 h-4" />
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors flex items-center justify-between">
                {model.title}
              </h3>
              <p className="text-sm text-slate-400 line-clamp-2 leading-relaxed">
                {model.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
