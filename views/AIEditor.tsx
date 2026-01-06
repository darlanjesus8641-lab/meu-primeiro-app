
import React, { useState, useRef } from 'react';
import { Upload, Wand2, RefreshCw, Download, Camera, ArrowLeft } from 'lucide-react';
import { editImageWithAI } from '../services/geminiService';

const AIEditor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        setEditedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt.trim()) return;

    setIsProcessing(true);
    setError(null);
    try {
      const result = await editImageWithAI(image, prompt);
      if (result) {
        setEditedImage(result);
      } else {
        setError("Não foi possível processar a imagem. Tente novamente.");
      }
    } catch (err) {
      setError("Ocorreu um erro ao conectar com a IA. Verifique sua chave API.");
    } finally {
      setIsProcessing(false);
    }
  };

  const suggestions = [
    "Adicione um filtro retrô dos anos 90",
    "Mude o fundo para uma rua de Paris",
    "Torne o look mais cyberpunk",
    "Remova o fundo",
    "Mude a cor da roupa para azul neon"
  ];

  return (
    <div className="min-h-screen bg-white pb-32">
      <header className="sticky top-0 bg-white/80 backdrop-blur-md z-40 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">AI Style Editor</h1>
        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
            <Wand2 size={14} className="text-blue-600" />
        </div>
      </header>

      <div className="px-6 py-4">
        {!image ? (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="w-full aspect-[4/5] border-2 border-dashed border-gray-200 rounded-[2rem] flex flex-col items-center justify-center gap-4 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
              <Upload size={24} className="text-blue-600" />
            </div>
            <div className="text-center">
              <p className="font-bold text-gray-900">Carregar Foto</p>
              <p className="text-xs text-gray-400 mt-1">Toque para selecionar da galeria</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl bg-black">
              <img 
                src={editedImage || image} 
                className={`w-full h-full object-contain transition-opacity duration-500 ${isProcessing ? 'opacity-40' : 'opacity-100'}`} 
                alt="Working image" 
              />
              
              {isProcessing && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <RefreshCw className="animate-spin mb-4" size={48} />
                  <p className="font-bold text-lg">A IA está criando...</p>
                </div>
              )}

              {editedImage && !isProcessing && (
                <button 
                  onClick={() => setEditedImage(null)}
                  className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40"
                >
                  <RefreshCw size={20} />
                </button>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => setPrompt(s)}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-[10px] font-bold text-gray-600 rounded-full transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="O que você quer mudar?"
                  className="flex-1 h-14 bg-gray-100 rounded-2xl px-4 text-sm font-medium outline-none focus:ring-2 ring-blue-500 transition-all"
                />
                <button
                  onClick={handleEdit}
                  disabled={isProcessing || !prompt.trim()}
                  className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 disabled:opacity-50 disabled:shadow-none"
                >
                  <Wand2 size={24} />
                </button>
              </div>

              {error && (
                <p className="text-red-500 text-xs font-medium text-center">{error}</p>
              )}

              <div className="flex gap-4">
                <button 
                  onClick={() => setImage(null)}
                  className="flex-1 py-4 bg-gray-100 text-gray-700 font-bold rounded-2xl"
                >
                  Trocar Foto
                </button>
                {editedImage && (
                  <button 
                    className="flex-1 py-4 bg-black text-white font-bold rounded-2xl flex items-center justify-center gap-2"
                  >
                    <Download size={18} />
                    Salvar
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
    </div>
  );
};

export default AIEditor;
