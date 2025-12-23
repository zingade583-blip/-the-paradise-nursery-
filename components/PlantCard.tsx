
import React, { useState } from 'react';
import { Plant } from '../types';
import { Plus, Info, Sparkles } from 'lucide-react';
import { getPlantCareTips } from '../geminiService';

interface PlantCardProps {
  plant: Plant;
  onAddToCart: (plant: Plant) => void;
  isInCart: boolean;
}

const PlantCard: React.FC<PlantCardProps> = ({ plant, onAddToCart, isInCart }) => {
  const [showTips, setShowTips] = useState(false);
  const [tips, setTips] = useState<string>('');
  const [loadingTips, setLoadingTips] = useState(false);

  const handleFetchTips = async () => {
    if (tips) {
      setShowTips(!showTips);
      return;
    }
    
    setLoadingTips(true);
    const result = await getPlantCareTips(plant.name);
    setTips(result);
    setLoadingTips(false);
    setShowTips(true);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden group hover:shadow-md transition-shadow">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={plant.image} 
          alt={plant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4">
          <button 
            onClick={handleFetchTips}
            className="p-2 bg-white/90 backdrop-blur rounded-full text-emerald-600 shadow-sm hover:bg-emerald-50 transition-colors"
            title="Get Care Tips"
          >
            <Sparkles className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-stone-900">{plant.name}</h3>
          <span className="text-emerald-700 font-semibold">${plant.price}</span>
        </div>
        
        <p className="text-stone-500 text-sm mb-4 line-clamp-2">
          {plant.description}
        </p>

        {showTips && (
          <div className="mb-4 p-3 bg-emerald-50 rounded-lg text-xs text-emerald-800 animate-in fade-in slide-in-from-top-2">
            <div className="font-bold mb-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> AI Care Tips
            </div>
            {loadingTips ? (
              <p className="italic">Generating tips...</p>
            ) : (
              <p className="whitespace-pre-line leading-relaxed">{tips}</p>
            )}
          </div>
        )}

        <button
          onClick={() => onAddToCart(plant)}
          className={`w-full py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 font-medium transition-all ${
            isInCart 
            ? 'bg-stone-100 text-stone-500 cursor-default' 
            : 'bg-emerald-600 text-white hover:bg-emerald-700 active:scale-95'
          }`}
          disabled={isInCart}
        >
          {isInCart ? (
            'Added to Cart'
          ) : (
            <>
              <Plus className="w-4 h-4" />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default PlantCard;
