
import React, { useState } from 'react';
import { Search, Heart, Share2, ArrowLeft } from 'lucide-react';
import { TRENDS } from '../constants';
import { Generation, Trend } from '../types';

interface FeedProps {
  onTrendSelect: (trend: Trend) => void;
  onBack: () => void;
}

const Feed: React.FC<FeedProps> = ({ onTrendSelect, onBack }) => {
  const [activeFilter, setActiveFilter] = useState<Generation>(Generation.ALL);
  const filters = Object.values(Generation);

  const filteredTrends = activeFilter === Generation.ALL 
    ? TRENDS 
    : TRENDS.filter(t => t.generation === activeFilter);

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Top Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md z-40 px-6 py-4 flex items-center justify-between">
        <button onClick={onBack} className="text-gray-900">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Feed de Tendências</h1>
        <button className="text-gray-900">
          <Search size={24} />
        </button>
      </header>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto px-6 py-4 no-scrollbar">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-medium border transition-all ${
              activeFilter === filter
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-600 border-gray-200'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Masonry Feed */}
      <div className="masonry px-6">
        {filteredTrends.map((trend) => (
          <div
            key={trend.id}
            onClick={() => onTrendSelect(trend)}
            className="masonry-item group cursor-pointer"
          >
            <div className="bg-gray-100 rounded-3xl overflow-hidden relative shadow-sm hover:shadow-md transition-shadow">
              <img
                src={trend.imageUrl}
                alt={trend.title}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="mt-3 px-1">
              <h3 className="font-bold text-gray-900 leading-tight">{trend.title}</h3>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">{trend.description}</p>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${trend.author}`} alt={trend.author} />
                  </div>
                  <span className="text-[10px] text-gray-600 font-medium">Autor</span>
                </div>
                <div className="flex gap-2 text-gray-400">
                  <Heart size={16} />
                  <Share2 size={16} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feed;
