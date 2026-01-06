
import React from 'react';
import { Settings, Bookmark, Bell, Upload, Search, Home, User as UserIcon } from 'lucide-react';

const Profile: React.FC = () => {
  const savedItems = [
    { title: 'Y2K Revival', tag: 'Gen Z', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400' },
    { title: 'Gorpcore', tag: 'Millennial', img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=400' },
    { title: 'Quiet Luxury', tag: 'Millennial', img: 'https://images.unsplash.com/photo-1539109132314-d49c02d21206?auto=format&fit=crop&q=80&w=400' },
    { title: 'Indie Sleaze', tag: 'Millennial', img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=400' },
  ];

  return (
    <div className="min-h-screen bg-[#f7f3e9] pb-24">
      {/* User Header */}
      <div className="bg-[#d4c38d] h-48 rounded-b-[3rem] relative flex flex-col items-center pt-8">
        <h1 className="text-lg font-bold text-gray-800">Perfil do Usuário</h1>
        <button className="absolute right-6 top-8 text-gray-700 flex flex-col items-center">
          <Settings size={24} />
          <span className="text-[10px] font-medium mt-1">Configurações</span>
        </button>
      </div>

      <div className="-mt-16 flex flex-col items-center px-6 relative z-10">
        <div className="w-32 h-32 rounded-full border-4 border-[#f7f3e9] overflow-hidden shadow-lg bg-white">
          <img
            src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=400"
            alt="User avatar"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="text-center mt-4">
          <h2 className="text-2xl font-black text-gray-900">Ana Silva</h2>
          <p className="text-sm text-gray-600 font-medium">Fashion Enthusiast. Gen Z Style.</p>
          <p className="text-xs text-gray-400 mt-1">Rio de Janeiro.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 px-6">
        <div className="flex border-b border-gray-200">
          <button className="flex-1 py-4 text-sm font-bold border-b-2 border-black">Tendências Salvas</button>
          <button className="flex-1 py-4 text-sm font-bold text-gray-400">Preferências</button>
        </div>

        {/* Saved Grid */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          {savedItems.map((item, idx) => (
            <div key={idx} className="bg-white/50 rounded-2xl p-3 relative group">
              <div className="aspect-[4/5] rounded-xl overflow-hidden mb-3">
                <img src={item.img} className="w-full h-full object-cover" alt={item.title} />
              </div>
              <h3 className="text-sm font-bold text-gray-900">{item.title}</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{item.tag}</p>
              <button className="absolute top-5 right-5 p-1.5 bg-white/80 rounded-lg text-gray-700">
                <Bookmark size={14} fill="currentColor" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
