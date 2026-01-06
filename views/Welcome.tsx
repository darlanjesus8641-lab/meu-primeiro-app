
import React from 'react';

interface WelcomeProps {
  onStart: () => void;
  onExplore: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onStart, onExplore }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-lg font-bold text-gray-800 tracking-tight">
          Generations <span className="text-blue-600">Style</span>
        </h2>
      </div>

      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 leading-tight mb-4">
          Bem-vindo ao Seu<br />Mundo da Moda.
        </h1>
        <p className="text-gray-500 text-base leading-relaxed max-w-xs mx-auto">
          Descubra tendências de todas as épocas. Inspire-se com estilos de várias gerações e crie o seu próprio.
        </p>
      </div>

      <div className="relative w-full h-80 mb-12 flex flex-col items-center justify-center overflow-hidden">
         {/* Overlapping Image Cards */}
         <div className="absolute top-0 w-64 h-32 rounded-3xl overflow-hidden shadow-lg rotate-[-2deg] z-10 translate-y-0">
           <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Vintage fashion" />
         </div>
         <div className="absolute top-16 w-72 h-36 rounded-3xl overflow-hidden shadow-xl z-20 border-4 border-white">
           <img src="https://images.unsplash.com/photo-1529139513066-55c29cc26f64?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Street fashion" />
         </div>
         <div className="absolute top-36 w-64 h-32 rounded-3xl overflow-hidden shadow-lg rotate-[2deg] z-10">
           <img src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Formal fashion" />
         </div>
      </div>

      <div className="w-full flex flex-col gap-4 max-w-xs">
        <button
          onClick={onStart}
          className="w-full py-4 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white font-bold rounded-2xl shadow-lg hover:opacity-90 transition-opacity"
        >
          Começar Agora
        </button>
        <button
          onClick={onExplore}
          className="w-full py-4 border-2 border-gray-900 text-gray-900 font-bold rounded-2xl hover:bg-gray-50 transition-colors"
        >
          Explorar Tendências
        </button>
      </div>
    </div>
  );
};

export default Welcome;
