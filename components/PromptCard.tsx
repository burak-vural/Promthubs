
import React from 'react';
import { Link } from 'react-router-dom';
import { Prompt } from '../types';

interface PromptCardProps {
  prompt: Prompt;
}

const PromptCard: React.FC<PromptCardProps> = ({ prompt }) => {
  return (
    <Link to={`/prompt/${prompt.id}`} className="block">
      <div className="glass-card rounded-[2.5rem] p-6 h-full flex flex-col group border border-black/5">
        <div className="flex justify-between items-start mb-4">
          <span className="bg-black/5 text-slate-800 text-[10px] uppercase tracking-widest font-black px-3 py-1 rounded-full border border-black/5 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
            {prompt.category}
          </span>
          <div className="flex items-center gap-1 text-orange-400">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <span className="text-sm font-bold text-slate-900">{prompt.rating}</span>
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors text-slate-900">{prompt.title}</h3>
        <p className="text-slate-500 text-sm line-clamp-3 mb-6 flex-grow leading-relaxed">
          {prompt.description}
        </p>
        
        <div className="flex items-center justify-between pt-6 border-t border-black/5">
          <div className="flex items-center gap-2">
            <img src={prompt.authorAvatar} alt={prompt.authorName} className="w-6 h-6 rounded-full border border-black/10" />
            <span className="text-xs text-slate-600 font-semibold">{prompt.authorName}</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
             <div className="flex items-center gap-1 group/like">
                <svg className="w-4 h-4 transition-colors group-hover/like:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                <span className="text-xs font-bold">{prompt.likes}</span>
             </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PromptCard;
