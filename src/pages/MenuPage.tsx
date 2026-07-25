import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search as SearchIcon, SlidersHorizontal } from "lucide-react";
import { foodService } from "@/services/food.service";
import { FoodItem, Category } from "@/types";
import { useCartStore } from "@/store/cart.store";
import { FoodCard } from "@/components/food/FoodCard";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { RecentlyViewedSection } from "@/components/food/RecentlyViewedSection";
import { useTitle } from "@/hooks/useTitle";

type SortOption = "recommended" | "price-asc" | "price-desc" | "rating" | "time";

export default function MenuPage() {
  useTitle("Menu | Madras Table");
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") as Category | null;
  const initialSearch = searchParams.get("search") || "";

  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [categories, setCategories] = useState<{name: Category; image: string}[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">(initialCategory || "All");
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [isBestsellerOnly, setIsBestsellerOnly] = useState(false);
  const [under300, setUnder300] = useState(false);
  
  const [sortBy, setSortBy] = useState<SortOption>("recommended");

  const addItem = useCartStore(state => state.addItem);

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      try {
        const [allFoods, allCategories] = await Promise.all([
          foodService.getFoods(),
          foodService.getCategories()
        ]);
        setFoods(allFoods);
        setCategories(allCategories);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const handleAddToCart = (food: FoodItem) => {
    addItem(food, 1, food.variants?.[0], [], "");
  };

  const filteredFoods = useMemo(() => {
    let result = [...foods];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(f => 
        f.name.toLowerCase().includes(q) || 
        f.description.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter(f => f.category === selectedCategory);
    }

    if (isVegOnly) result = result.filter(f => f.isVeg);
    if (isBestsellerOnly) result = result.filter(f => f.isBestseller);
    if (under300) result = result.filter(f => f.price <= 300);

    // Sorting
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "time":
        // Sort by prep time length conceptually (e.g. "15 min" -> 15)
        result.sort((a, b) => {
          const tA = a.preparationTime || 99;
          const tB = b.preparationTime || 99;
          return tA - tB;
        });
        break;
      case "recommended":
      default:
        // No strict sort, perhaps bestsellers first
        result.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
        break;
    }

    return result;
  }, [foods, searchQuery, selectedCategory, isVegOnly, isBestsellerOnly, under300, sortBy]);


  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-brand-saffron border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-outfit font-bold text-brand-charcoal mb-3">Explore our menu</h1>
        <p className="text-brand-gray text-lg">Something comforting. Something spicy. Something you've been craving.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        {/* Sidebar Filters (Desktop) & Top Filters (Mobile) */}
        <div className="lg:hidden mb-4">
          <Button variant="outline" className="w-full gap-2" onClick={() => setShowMobileFilters(!showMobileFilters)}>
            <SlidersHorizontal className="w-4 h-4" /> {showMobileFilters ? "Hide Filters" : "Show Filters"}
          </Button>
        </div>

        <aside className={`w-full lg:w-64 shrink-0 flex flex-col gap-6 ${showMobileFilters ? 'block' : 'hidden lg:flex'}`}>
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-gray" />
            <Input 
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchParams(prev => {
                  const newParams = new URLSearchParams(prev);
                  if (e.target.value) newParams.set("search", e.target.value);
                  else newParams.delete("search");
                  return newParams;
                }, { replace: true });
              }}
              className="pl-10 bg-brand-lightgray border-none"
            />
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-outfit font-bold text-lg flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5" /> Filters
            </h3>
            
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={isVegOnly} 
                  onChange={(e) => setIsVegOnly(e.target.checked)}
                  className="w-4 h-4 rounded border-brand-gray/30 text-brand-saffron focus:ring-brand-saffron"
                />
                <span className="text-sm font-medium">Vegetarian</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={isBestsellerOnly} 
                  onChange={(e) => setIsBestsellerOnly(e.target.checked)}
                  className="w-4 h-4 rounded border-brand-gray/30 text-brand-saffron focus:ring-brand-saffron"
                />
                <span className="text-sm font-medium">Bestseller</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={under300} 
                  onChange={(e) => setUnder300(e.target.checked)}
                  className="w-4 h-4 rounded border-brand-gray/30 text-brand-saffron focus:ring-brand-saffron"
                />
                <span className="text-sm font-medium">Under ₹300</span>
              </label>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-outfit font-bold text-lg">Sort By</h3>
            <select 
              className="w-full bg-brand-lightgray border-none rounded-lg p-3 text-sm font-medium outline-none focus:ring-2 focus:ring-brand-saffron"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Rating</option>
              <option value="time">Preparation Time</option>
            </select>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Categories Horizontal Scroll */}
          <div className="flex overflow-x-auto scrollbar-hide gap-3 mb-8 pb-4">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`px-5 py-2.5 rounded-full whitespace-nowrap text-sm font-semibold transition-colors ${selectedCategory === "All" ? "bg-brand-charcoal text-white" : "bg-brand-lightgray text-brand-charcoal hover:bg-brand-gray/20"}`}
            >
              All Dishes
            </button>
            {categories.map(cat => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-5 py-2.5 rounded-full whitespace-nowrap text-sm font-semibold transition-colors ${selectedCategory === cat.name ? "bg-brand-charcoal text-white" : "bg-brand-lightgray text-brand-charcoal hover:bg-brand-gray/20"}`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Results Grid */}
          {filteredFoods.length === 0 ? (
            <div className="text-center py-20 bg-brand-lightgray rounded-2xl">
              <h3 className="font-outfit font-bold text-xl text-brand-charcoal mb-2">We couldn't find that craving.</h3>
              <p className="text-brand-gray mb-6">Try adjusting your filters or search term.</p>
              <Button onClick={() => {
                setSearchQuery("");
                setIsVegOnly(false);
                setIsBestsellerOnly(false);
                setUnder300(false);
                setSelectedCategory("All");
              }}>Clear Filters</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredFoods.map(food => (
                <FoodCard key={food.id} food={food} onAddToCart={handleAddToCart} />
              ))}
            </div>
          )}
        </div>
      </div>
      
      <div className="-mx-4 md:-mx-6 pt-12 border-t border-brand-charcoal/5">
        <RecentlyViewedSection />
      </div>
    </div>
  );
}
