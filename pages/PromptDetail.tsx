
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PROMPTS } from '../constants';

const PromptDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const prompt = MOCK_PROMPTS.find(p => p.id === id);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [copied, setCopied] = useState(false);

  if (!prompt) return <div className="text-center py-20 text-slate-900 font-bold">Prompt not found.</div>;

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-black flex items-center gap-2 mb-8 transition-colors font-bold text-sm uppercase tracking-widest">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
        Back to Explore
      </button>

      <div className="bg-white rounded-[3.5rem] p-8 md:p-12 mb-12 border border-black/5 shadow-2xl">
        <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
          <div>
            <span className="bg-blue-50 text-blue-600 text-[10px] uppercase tracking-[0.2em] font-black px-4 py-1.5 rounded-full border border-blue-100 mb-4 inline-block">
              {prompt.category}
            </span>
            <h1 className="text-4xl font-black mb-3 text-slate-900">{prompt.title}</h1>
            <div className="flex items-center gap-4 text-slate-500">
               <div className="flex items-center gap-2">
                 <img src={prompt.authorAvatar} alt="" className="w-6 h-6 rounded-full border border-black/5" />
                 <span className="text-sm font-medium">by <span className="text-slate-900 font-black">{prompt.authorName}</span></span>
               </div>
               <span>•</span>
               <div className="flex items-center gap-1 text-orange-400">
                 <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
                 <span className="text-sm font-bold text-slate-900">{prompt.rating}</span>
                 <span className="text-xs text-slate-400 ml-1 font-medium">({prompt.reviewsCount} reviews)</span>
               </div>
            </div>
          </div>
          <button className="bg-slate-50 flex items-center gap-2 px-6 py-3 rounded-2xl border border-black/5 hover:bg-red-50 transition-colors">
            <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
            <span className="font-black text-slate-900">{prompt.likes}</span>
          </button>
        </div>

        <p className="text-slate-600 text-lg mb-10 leading-relaxed font-medium">
          {prompt.description}
        </p>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-100 to-purple-100 rounded-[2.5rem] blur opacity-30"></div>
          <div className="relative bg-slate-900 rounded-[2rem] p-8 border border-white/5">
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">System Protocol</span>
              <button 
                onClick={handleCopy}
                className={`text-xs font-black px-6 py-2.5 rounded-full transition-all shadow-lg ${copied ? 'bg-green-500 text-white' : 'bg-white text-black hover:scale-105 active:scale-95'}`}
              >
                {copied ? 'Success!' : 'Copy Code'}
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-slate-100 font-mono text-sm leading-relaxed overflow-x-auto">
              {prompt.content}
            </pre>
          </div>
        </div>
      </div>

      {/* Review Section */}
      <section className="mb-20">
        <h2 className="text-2xl font-black mb-8 text-slate-900">Community Feedback</h2>
        
        <div className="bg-white rounded-[2.5rem] p-8 border border-black/5 shadow-sm mb-10">
          <h3 className="font-black mb-4 text-slate-800">Post a Rating</h3>
          <div className="flex gap-4 mb-6">
            {[1,2,3,4,5].map(star => (
              <button key={star} onClick={() => setRating(star)} className={`text-3xl transition-transform hover:scale-110 ${rating >= star ? 'text-orange-400' : 'text-slate-100'}`}>★</button>
            ))}
          </div>
          <textarea 
            placeholder="Share your results with this prompt..."
            className="w-full bg-slate-50 border border-black/5 rounded-2xl p-6 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-blue-500 mb-6 h-32 transition-colors font-medium"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <button className="bg-black text-white px-10 py-4 rounded-full font-black hover:opacity-80 transition-opacity shadow-xl shadow-black/10">
            Submit Review
          </button>
        </div>

        <div className="space-y-6">
          {prompt.reviews.length > 0 ? (
            prompt.reviews.map(review => (
              <div key={review.id} className="bg-white rounded-[2rem] p-6 border border-black/5 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <img src={review.userAvatar} alt="" className="w-10 h-10 rounded-full border border-black/5" />
                    <div>
                      <h4 className="font-black text-sm text-slate-900">{review.userName}</h4>
                      <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex text-orange-400 text-xs">
                    {Array.from({length: 5}).map((_, i) => (
                      <span key={i}>{i < review.rating ? '★' : '☆'}</span>
                    ))}
                  </div>
                </div>
                <p className="text-slate-600 text-sm font-medium leading-relaxed">{review.comment}</p>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-black/[0.02] rounded-[2.5rem] border border-dashed border-black/10">
              <p className="text-slate-400 font-bold">No logs found. Be the first to review.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default PromptDetail;
