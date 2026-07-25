import { useEffect, useState } from "react";
import { foodService } from "@/services/food.service";
import { FoodItem } from "@/types";
import { FoodCard } from "@/components/food/FoodCard";
import { useCartStore } from "@/store/cart.store";

interface RecommendationProps {
  title: string;
  subtitle?: string;
  type: "frequently-ordered" | "similar" | "popular" | "recently-viewed";
  foodId?: string; // used for frequently-ordered or similar
  category?: string; // used for similar
}

export function RecommendationSection({ title, subtitle, type, foodId, category }: RecommendationProps) {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      try {
        let results: FoodItem[] = [];
        const allFoods = await foodService.getFoods();

        if (type === "frequently-ordered" && foodId) {
          // Mock frequently ordered together logic (just picking 3 random items from different categories)
          results = allFoods.filter(f => f.id !== foodId).sort(() => 0.5 - Math.random()).slice(0, 3);
        } else if (type === "similar" && category) {
          results = allFoods.filter(f => f.category === category && f.id !== foodId).slice(0, 4);
        } else if (type === "popular") {
          results = allFoods.filter(f => f.isBestseller).slice(0, 4);
        } else if (type === "recently-viewed") {
          // handled differently if we want to use personalization store directly
          // but we can also just fetch all and filter by store IDs in the parent component
        }

        setFoods(results);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    if (type !== "recently-viewed") {
      fetchRecommendations();
    }
  }, [type, foodId, category]);

  const handleAddToCart = (food: FoodItem) => {
    addItem(food, 1, food.variants?.[0], [], "");
  };

  if (type !== "recently-viewed" && foods.length === 0 && !loading) {
    return null;
  }

  return (
    <div className="py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-outfit font-bold text-brand-charcoal">{title}</h2>
        {subtitle && <p className="text-brand-gray mt-1">{subtitle}</p>}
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
  );
}
