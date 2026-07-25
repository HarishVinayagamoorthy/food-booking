import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { useFavoritesStore } from "@/store/favorites.store";
import { FoodCard } from "@/components/food/FoodCard";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cart.store";
import { FoodItem } from "@/types";
import { useTitle } from "@/hooks/useTitle";

export default function FavoritesPage() {
  useTitle("Favorites | Madras Table");
  const navigate = useNavigate();
  const { items: favoriteItems } = useFavoritesStore();
  const addItem = useCartStore(state => state.addItem);

  const handleAddToCart = (food: FoodItem) => {
    addItem(food, 1, food.variants?.[0], [], "");
  };

  if (favoriteItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center flex flex-col items-center">
        <div className="w-24 h-24 bg-brand-lightgray rounded-full flex items-center justify-center mb-6">
          <Heart className="w-12 h-12 text-brand-gray/40" />
        </div>
        <h2 className="text-3xl font-outfit font-bold text-brand-charcoal mb-4">No favorites yet</h2>
        <p className="text-brand-gray mb-8 max-w-md mx-auto">Tap the heart icon on any dish to save it here for quick access later.</p>
        <Button size="lg" onClick={() => navigate('/menu')}>Explore Menu</Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <h1 className="text-3xl font-outfit font-bold text-brand-charcoal mb-2">Your Favorites</h1>
      <p className="text-brand-gray mb-8">Quickly reorder the dishes you love the most.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {favoriteItems.map(food => (
          <FoodCard key={food.id} food={food} onAddToCart={handleAddToCart} />
        ))}
      </div>
    </div>
  );
}
