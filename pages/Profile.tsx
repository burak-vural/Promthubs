
import React, { useState } from 'react';
import { MOCK_USER } from '../constants';

const Profile: React.FC = () => {
  const [user, setUser] = useState(MOCK_USER);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    username: user.username,
    bio: user.bio || '',
    email: user.email
  });

  const handleSave = () => {
    setUser({ ...user, ...formData });
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="bg-white rounded-[3.5rem] border border-black/5 shadow-2xl overflow-hidden">
        {/* Cover */}
        <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative">
          <div className="absolute -bottom-16 left-12">
            <div className="relative group">
              <img src={user.avatar} alt="" className="w-32 h-32 rounded-[2.5rem] border-8 border-white shadow-2xl" />
              {isEditing && (
                <div className="absolute inset-0 bg-black/30 rounded-[2.5rem] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pt-24 px-12 pb-12">
          <div className="flex flex-wrap justify-between items-start gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-black text-slate-900">{user.name}</h1>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mt-1">@{user.username}</p>
            </div>
            <button 
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="bg-black text-white px-10 py-3 rounded-full font-black hover:opacity-80 transition-all shadow-xl shadow-black/10 active:scale-95"
            >
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-3">Display Name</label>
                {isEditing ? (
                  <input 
                    className="w-full bg-slate-50 border border-black/5 rounded-2xl p-4 outline-none focus:border-blue-500 font-bold text-slate-900 transition-colors" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                ) : (
                  <p className="text-slate-900 text-xl font-bold">{user.name}</p>
                )}
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-3">Username</label>
                {isEditing ? (
                  <input 
                    className="w-full bg-slate-50 border border-black/5 rounded-2xl p-4 outline-none focus:border-blue-500 font-bold text-slate-900 transition-colors" 
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                  />
                ) : (
                  <p className="text-slate-900 text-xl font-bold">@{user.username}</p>
                )}
              </div>
               <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-3">Communications</label>
                {isEditing ? (
                  <input 
                    className="w-full bg-slate-50 border border-black/5 rounded-2xl p-4 outline-none focus:border-blue-500 font-bold text-slate-900 transition-colors" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                ) : (
                  <p className="text-slate-900 text-xl font-bold">{user.email}</p>
                )}
              </div>
            </div>

            <div>
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-3">Bio & Philosophy</label>
                {isEditing ? (
                  <textarea 
                    className="w-full bg-slate-50 border border-black/5 rounded-2xl p-4 outline-none focus:border-blue-500 h-40 font-medium text-slate-900 resize-none transition-colors" 
                    value={formData.bio}
                    onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  />
                ) : (
                  <p className="text-slate-600 leading-relaxed font-medium">{user.bio || 'The cosmos awaits your story.'}</p>
                )}
                
                <div className="mt-12 flex gap-10">
                  <div className="text-center md:text-left">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Artifacts</p>
                    <p className="text-3xl font-black text-slate-900">12</p>
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Endorsed</p>
                    <p className="text-3xl font-black text-slate-900">2.4k</p>
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Reviews</p>
                    <p className="text-3xl font-black text-slate-900">48</p>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
