
import React from 'react';
import { ArrowLeft, Share, Heart } from 'lucide-react';
import { Trend } from '../types';

interface TrendDetailProps {
  trend: Trend;
  onBack: () => void;
}

const TrendDetail: React.FC<TrendDetailProps> = ({ trend, onBack }) => {
  return (
    <div className="min-h-screen bg-white pb-12">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 px-6 py-4 flex items-center justify-between">
        <button onClick={onBack} className="text-blue-600">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-900">Detalhes da Tendência</h1>
        <button className="text-blue-600">
          <Share size={24} />
        </button>
      </header>

      <div className="pt-20 px-6">
        {/* Main Hero Card */}
        <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/3] mb-8 shadow-xl">
          <img src={trend.imageUrl} className="w-full h-full object-cover" alt={trend.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col items-center justify-center p-6 text-white text-center">
            <h2 className="text-5xl font-black mb-1">{trend.title.split(' ').pop()} Revival</h2>
            <p className="text-lg font-medium opacity-90">Nostalgia dos Anos 2000</p>
          </div>
        </div>

        {/* Gallery Thumbnails */}
        <div className="flex gap-4 overflow-x-auto no-scrollbar mb-10">
          {trend.gallery?.map((img, idx) => (
            <div key={idx} className={`min-w-[100px] h-[100px] rounded-2xl overflow-hidden border-2 transition-all ${idx === 2 ? 'border-blue-500 scale-105' : 'border-transparent opacity-80'}`}>
              <img src={img} className="w-full h-full object-cover" alt="Gallery" />
            </div>
          ))}
        </div>

        {/* Content Sections */}
        <div className="space-y-8">
          <section>
            <h3 className="text-xl font-extrabold text-gray-900 mb-3">Sobre a Tendência</h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              {trend.history || "A estética celebra o estilo futurista e nostálgico marcado por peças brilhantes, tecnologia vintage e uma atitude ousada."}
            </p>
          </section>

          <section className="border-t border-gray-100 pt-6">
            <h3 className="text-xl font-extrabold text-gray-900 mb-3">Origem & História</h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              {trend.history || "Emergindo na virada do milênio, esta tendência foi impulsionada pela cultura pop, música e o boom da internet."}
            </p>
          </section>

          <section className="border-t border-gray-100 pt-6">
            <h3 className="text-xl font-extrabold text-gray-900 mb-3">Como Incorporar</h3>
            <ul className="space-y-3">
              {trend.tips?.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></span>
                  {tip}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Action Button */}
        <div className="mt-12 sticky bottom-6 left-0 right-0 px-2">
          <button className="w-full py-5 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-200 flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors">
            <Heart size={20} fill="currentColor" />
            Salvar Tendência
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrendDetail;
