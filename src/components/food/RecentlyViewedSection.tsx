import { useEffect, useState } from "react";
import { foodService } from "@/services/food.service";
import { FoodItem } from "@/types";
import { FoodCard } from "@/components/food/FoodCard";
import { useCartStore } from "@/store/cart.store";
import { usePersonalizationStore } from "@/store/personalization.store";

export function RecentlyViewedSection() {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((state) => state.addItem);
  const { recentlyViewed } = usePersonalizationStore();

  useEffect(() => {
    const fetchRecentlyViewed = async () => {
      if (recentlyViewed.length === 0) {
        setFoods([]);
        setLoading(false);
        return;
      }
      
      setLoading(true);
      try {
        const allFoods = await foodService.getFoods();
        // Maintain order of recentlyViewed array
        const results = recentlyViewed
          .map(id => allFoods.find(f => f.id === id))
          .filter((f): f is FoodItem => f !== undefined);
        
        setFoods(results);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchRecentlyViewed();
  }, [recentlyViewed]);

  const handleAddToCart = (food: FoodItem) => {
    addItem(food, 1, food.variants?.[0], [], "");
  };

  if (foods.length === 0 && !loading) {
    return null;
  }

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <h2 className="text-3xl font-outfit font-bold text-brand-charcoal">Recently Viewed</h2>
          <p className="text-brand-gray mt-1">Pick up where you left off</p>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-brand-lightgray rounded-2xl h-[300px] animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {foods.map(food => (
              <FoodCard key={food.id} food={food} onAddToCart={handleAddToCart} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
