import { FoodItem } from "@/types";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { formatCurrency } from "@/lib/utils";
import { Heart, Clock, Star } from "lucide-react";
import { useFavoritesStore } from "@/store/favorites.store";
import { Link } from "react-router-dom";

interface FoodCardProps {
  food: FoodItem;
  onAddToCart?: (food: FoodItem) => void;
}

export function FoodCard({ food, onAddToCart }: FoodCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavoritesStore();
  const favorite = isFavorite(food.id);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    if (favorite) removeFavorite(food.id);
    else addFavorite(food);
  };

  return (
    <Link to={`/menu/${food.slug}`}>
      <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full flex flex-col">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <ImageWithFallback
            src={food.image}
            alt={food.imageAlt}
            className={`w-full h-full ${food.isAvailable === false ? 'grayscale opacity-80' : ''}`}
            imageClassName="group-hover:scale-105 transition-transform duration-500 w-full h-full object-cover"
          />
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <button
              onClick={toggleFavorite}
              className="p-2 rounded-full bg-white/90 shadow-sm text-brand-charcoal hover:text-brand-red transition-colors"
            >
              <Heart className={`w-5 h-5 ${favorite ? 'fill-brand-red text-brand-red' : ''}`} />
            </button>
          </div>
          {food.isAvailable === false && (
            <div className="absolute top-3 left-3">
              <Badge variant="destructive" className="border-none shadow-sm bg-brand-red">
                Unavailable
              </Badge>
            </div>
          )}
          {food.isBestseller && food.isAvailable !== false && (
            <div className="absolute top-3 left-3">
              <Badge variant="warning" className="bg-brand-saffron text-white border-none shadow-sm">
                Bestseller
              </Badge>
            </div>
          )}
        </div>
        <CardContent className="p-4 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2 gap-2">
            <h3 className="font-outfit font-semibold text-lg leading-tight line-clamp-1">{food.name}</h3>
            <div className="flex items-center gap-1 shrink-0 bg-brand-lightgray px-1.5 py-0.5 rounded text-sm">
              <Star className="w-3.5 h-3.5 fill-brand-saffron text-brand-saffron" />
              <span className="font-medium text-brand-charcoal">{food.rating}</span>
            </div>
          </div>
          
          <p className="text-brand-gray text-sm line-clamp-2 mb-4 flex-grow">
            {food.description}
          </p>

          <div className="flex items-center gap-4 text-xs text-brand-gray mb-4">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{food.preparationTime}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className={`w-3 h-3 border rounded-sm flex items-center justify-center ${food.isVeg ? 'border-brand-green' : 'border-brand-red'}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${food.isVeg ? 'bg-brand-green' : 'bg-brand-red'}`} />
              </div>
              <span>{food.isVeg ? 'Veg' : 'Non-veg'}</span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-auto">
            <div className="font-outfit font-bold text-xl text-brand-charcoal">
              {formatCurrency(food.price)}
            </div>
            <Button 
              onClick={(e) => {
                e.preventDefault();
                onAddToCart?.(food);
              }}
              size="sm"
              disabled={food.isAvailable === false}
            >
              {food.isAvailable === false ? "Unavailable" : "Add"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
