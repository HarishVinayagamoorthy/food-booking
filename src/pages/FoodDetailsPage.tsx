import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, Clock, Heart, Check, ChevronRight } from "lucide-react";
import { foodService } from "@/services/food.service";
import { FoodItem, FoodVariant, FoodAddon } from "@/types";
import { useCartStore } from "@/store/cart.store";
import { useFavoritesStore } from "@/store/favorites.store";
import { usePersonalizationStore } from "@/store/personalization.store";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { RecommendationSection } from "@/components/food/RecommendationSection";
import { formatCurrency } from "@/lib/utils";

export default function FoodDetailsPage() {
  const { foodId } = useParams();
  const navigate = useNavigate();
  const [food, setFood] = useState<FoodItem | null>(null);
  const [loading, setLoading] = useState(true);

  // Customization state
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<FoodVariant | undefined>(undefined);
  const [selectedAddons, setSelectedAddons] = useState<FoodAddon[]>([]);
  const [instructions, setInstructions] = useState("");
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const addItem = useCartStore(state => state.addItem);
  const { isFavorite, addFavorite, removeFavorite } = useFavoritesStore();
  const { addRecentlyViewed } = usePersonalizationStore();

  useEffect(() => {
    const fetchFood = async () => {
      if (!foodId) return;
      setLoading(true);
      try {
        const allFoods = await foodService.getFoods();
        // Since slug is used in the URL but param is named foodId
        const foundFood = allFoods.find(f => f.slug === foodId || f.id === foodId);
        if (foundFood) {
          setFood(foundFood);
          addRecentlyViewed(foundFood.id);
          if (foundFood.variants && foundFood.variants.length > 0) {
            setSelectedVariant(foundFood.variants[0]);
          }
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchFood();
  }, [foodId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-brand-saffron border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!food) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Food item not found</h2>
        <Button onClick={() => navigate('/menu')}>Back to Menu</Button>
      </div>
    );
  }

  const favorite = isFavorite(food.id);
  const toggleFavorite = () => favorite ? removeFavorite(food.id) : addFavorite(food);

  const toggleAddon = (addon: FoodAddon) => {
    setSelectedAddons(prev => 
      prev.find(a => a.id === addon.id)
        ? prev.filter(a => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const currentPrice = selectedVariant ? selectedVariant.price : food.price;
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const totalPrice = (currentPrice + addonsTotal) * quantity;

  const handleAddToCart = () => {
    addItem(food, quantity, selectedVariant, selectedAddons, instructions);
    // Could show a toast here in a full app
  };

  const images = food.images && food.images.length > 0 ? food.images : [food.image];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-brand-gray hover:text-brand-charcoal mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left: Images */}
        <div className="flex flex-col gap-4">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-sm relative">
            <ImageWithFallback 
              src={images[activeImageIndex]} 
              alt={food.imageAlt}
              className="w-full h-full"
              imageClassName="object-contain"
            />
            <button
              onClick={toggleFavorite}
              className="absolute top-4 right-4 p-3 rounded-full bg-white/90 shadow-sm text-brand-charcoal hover:text-brand-red transition-colors"
            >
              <Heart className={`w-6 h-6 ${favorite ? 'fill-brand-red text-brand-red' : ''}`} />
            </button>
          </div>
          {images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-24 h-24 shrink-0 rounded-xl overflow-hidden border-2 transition-colors ${activeImageIndex === idx ? 'border-brand-saffron' : 'border-transparent'}`}
                >
                  <ImageWithFallback src={img} alt={`Thumbnail ${idx}`} className="w-full h-full" imageClassName="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Details & Customization */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-3 text-brand-gray text-sm">
            <span className="uppercase tracking-wider font-semibold">{food.category}</span>
            <ChevronRight className="w-3 h-3" />
            <div className="flex items-center gap-1">
              <div className={`w-3 h-3 border rounded-sm flex items-center justify-center ${food.isVeg ? 'border-brand-green' : 'border-brand-red'}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${food.isVeg ? 'bg-brand-green' : 'bg-brand-red'}`} />
              </div>
              <span>{food.isVeg ? 'Veg' : 'Non-veg'}</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-outfit font-bold text-brand-charcoal mb-4">{food.name}</h1>
          
          <div className="flex items-center gap-6 mb-6">
            <div className="flex items-center gap-1.5 bg-brand-lightgray px-3 py-1 rounded-full">
              <Star className="w-4 h-4 fill-brand-saffron text-brand-saffron" />
              <span className="font-bold text-brand-charcoal">{food.rating}</span>
              <span className="text-brand-gray text-sm">({food.reviewCount} reviews)</span>
            </div>
            <div className="flex items-center gap-1.5 text-brand-gray">
              <Clock className="w-4 h-4" />
              <span className="font-medium">{food.preparationTime}</span>
            </div>
          </div>

          <p className="text-brand-gray leading-relaxed mb-8">
            {food.longDescription || food.description}
          </p>

          <div className="h-px bg-brand-charcoal/10 w-full mb-8" />

          {/* Variants / Portions */}
          {food.variants && food.variants.length > 0 && (
            <div className="mb-8">
              <h3 className="font-outfit font-bold text-xl mb-4">Choose Portion</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {food.variants.map(variant => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 text-left transition-colors ${selectedVariant?.id === variant.id ? 'border-brand-saffron bg-brand-saffron/5' : 'border-brand-charcoal/10 hover:border-brand-charcoal/20'}`}
                  >
                    <div>
                      <span className="font-semibold block text-brand-charcoal">{variant.name}</span>
                      <span className="text-brand-gray text-sm">{formatCurrency(variant.price)}</span>
                    </div>
                    {selectedVariant?.id === variant.id && (
                      <div className="w-6 h-6 rounded-full bg-brand-saffron flex items-center justify-center text-white">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add-ons */}
          {food.addOns && food.addOns.length > 0 && (
            <div className="mb-8">
              <h3 className="font-outfit font-bold text-xl mb-4">Add-ons</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {food.addOns.map(addon => {
                  const isSelected = selectedAddons.some(a => a.id === addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => toggleAddon(addon)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-colors ${isSelected ? 'border-brand-saffron bg-brand-saffron/5' : 'border-brand-charcoal/10 hover:border-brand-charcoal/20'}`}
                    >
                      <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${isSelected ? 'border-brand-saffron bg-brand-saffron text-white' : 'border-brand-gray/40'}`}>
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <div className="flex-1">
                        <span className="font-medium block text-brand-charcoal">{addon.name}</span>
                        <span className="text-brand-gray text-sm">+{formatCurrency(addon.price)}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Special Instructions */}
          <div className="mb-8">
            <h3 className="font-outfit font-bold text-xl mb-4">Special Instructions</h3>
            <textarea 
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="E.g. Less spicy, no onions, etc."
              className="w-full bg-brand-lightgray border-none rounded-xl p-4 min-h-[100px] resize-none outline-none focus:ring-2 focus:ring-brand-saffron"
            />
          </div>

          {/* Floating Action / Bottom bar for desktop */}
          <div className="sticky bottom-4 lg:static mt-auto bg-white p-4 lg:p-0 rounded-2xl shadow-xl lg:shadow-none border border-brand-charcoal/10 lg:border-none flex flex-col sm:flex-row items-center gap-4 z-40">
            <div className={`flex items-center justify-between bg-brand-lightgray rounded-xl p-1 w-full sm:w-auto ${food.isAvailable === false ? 'opacity-50 pointer-events-none' : ''}`}>
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center font-medium hover:bg-white rounded-lg transition-colors"
              >-</button>
              <span className="w-12 text-center font-bold text-lg">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center font-medium hover:bg-white rounded-lg transition-colors"
              >+</button>
            </div>
            <Button size="lg" className="w-full text-lg" onClick={handleAddToCart} disabled={food.isAvailable === false}>
              {food.isAvailable === false ? "Currently Unavailable" : `Add to Cart - ${formatCurrency(totalPrice)}`}
            </Button>
          </div>
          
        </div>
      </div>

      <div className="mt-16 pt-12 border-t border-brand-charcoal/5">
        <RecommendationSection 
          title="Frequently Ordered Together" 
          type="frequently-ordered" 
          foodId={food.id} 
        />
        
        <RecommendationSection 
          title="Similar Dishes" 
          subtitle="You might also like these"
          type="similar" 
          category={food.category} 
          foodId={food.id} 
        />
      </div>
    </div>
  );
}
