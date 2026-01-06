
import React from 'react';
import { ChevronRight, Search } from 'lucide-react';
import { GEN_PROFILES } from '../constants';

const GenerationProfiles: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-24">
      <div className="px-8 pt-16 pb-6">
        <h1 className="text-4xl font-black text-[#0a1e3b] mb-8">Perfis de Geração</h1>
        
        <div className="relative mb-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar Geração ou Estilo"
            className="w-full h-14 bg-white rounded-2xl pl-12 pr-4 text-gray-700 shadow-sm border border-transparent focus:border-blue-500 transition-all outline-none"
          />
        </div>

        <div className="space-y-6">
          {GEN_PROFILES.map((profile) => (
            <div
              key={profile.id}
              className="bg-white rounded-[2rem] p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-white"
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-gray-50">
                <img src={profile.imageUrl} alt={profile.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-gray-900 truncate">{profile.name} ({profile.years})</h3>
                <p className="text-xs text-gray-500 leading-snug mt-1 line-clamp-3">
                  {profile.description}
                </p>
              </div>
              <div className="text-gray-300 pr-2">
                <ChevronRight size={24} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GenerationProfiles;
