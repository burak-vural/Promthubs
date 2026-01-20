
import React, { useState } from 'react';
import { optimizePrompt } from '../services/geminiService';

const AIOptimizer: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleOptimize = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const result = await optimizePrompt(input);
    setOutput(result);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black mb-4">AI Prompt <span className="text-gradient">Optimizer</span></h1>
        <p className="text-slate-400 text-lg">Use Gemini intelligence to refine your prompts for peak performance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass rounded-[2.5rem] p-8 border border-white/10">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-4">Original Prompt</label>
          <textarea 
            className="w-full h-80 bg-slate-900/50 border border-white/5 rounded-2xl p-6 text-white placeholder:text-slate-700 outline-none focus:border-blue-500 transition-colors resize-none"
            placeholder="Type your basic prompt here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button 
            onClick={handleOptimize}
            disabled={loading}
            className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Optimizing...
              </span>
            ) : 'Optimize with Gemini'}
          </button>
        </div>

        <div className="glass rounded-[2.5rem] p-8 border border-white/10 relative">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-4">Enhanced Version</label>
          <div className="w-full h-80 bg-slate-900/50 border border-white/5 rounded-2xl p-6 text-slate-300 overflow-y-auto">
            {output ? (
              <pre className="whitespace-pre-wrap font-sans leading-relaxed">{output}</pre>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-700">
                <svg className="w-12 h-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                <p className="text-center px-8">Your optimized prompt will appear here after calculation.</p>
              </div>
            )}
          </div>
          {output && (
            <button 
              onClick={() => {
                navigator.clipboard.writeText(output);
                alert('Copied to clipboard!');
              }}
              className="absolute top-10 right-10 text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg border border-white/10 transition-colors"
            >
              Copy
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIOptimizer;
