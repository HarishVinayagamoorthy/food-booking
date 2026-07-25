import React, { useEffect, useState } from 'react';
import { foodService } from '@/services/food.service';
import { FoodItem } from '@/types';

export function ImageDebugger() {
  const [foods, setFoods] = useState<FoodItem[]>([]);

  useEffect(() => {
    foodService.getFoods().then(setFoods);
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/90 overflow-y-auto p-4 text-xs font-mono text-white">
      <h2 className="text-xl font-bold mb-4">Image Debugger</h2>
      <button onClick={() => window.location.reload()} className="mb-4 bg-white/20 px-2 py-1 rounded">Reload</button>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {foods.map(food => (
          <div key={food.id} className="border border-white/20 p-2 rounded flex flex-col">
            <div><strong>{food.name}</strong></div>
            <div className="break-all text-[10px] text-brand-saffron truncate">src: {String(food.image)}</div>
            <div>typeof src: {typeof food.image}</div>
            {typeof food.image === 'object' && food.image !== null && (
              <div className="text-red-400">Keys: {Object.keys(food.image).join(', ')}</div>
            )}
            <div className="mt-2 h-32 bg-white/10 relative flex items-center justify-center">
              <img 
                src={typeof food.image === 'string' ? food.image : (food.image as any)?.default || ''} 
                alt={food.name}
                className="max-h-full object-contain"
                onLoad={(e) => {
                  e.currentTarget.classList.add('border-4', 'border-green-500');
                }}
                onError={(e) => {
                  e.currentTarget.classList.add('border-4', 'border-red-500');
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
