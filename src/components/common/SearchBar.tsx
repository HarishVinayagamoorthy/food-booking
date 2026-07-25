import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, History, TrendingUp, ChefHat } from "lucide-react";
import { foodService } from "@/services/food.service";
import { usePersonalizationStore } from "@/store/personalization.store";
import { FoodItem } from "@/types";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";

export function SearchBar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<FoodItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { recentSearches, addRecentSearch, removeRecentSearch, clearRecentSearches } = usePersonalizationStore();

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.length > 1) {
        setIsSearching(true);
        try {
          const allFoods = await foodService.getFoods();
          const q = query.toLowerCase();
          const results = allFoods.filter(f => 
            f.name.toLowerCase().includes(q) || 
            f.description?.toLowerCase().includes(q) ||
            f.category.toLowerCase().includes(q)
          );
          setSuggestions(results.slice(0, 5));
        } catch (e) {
          console.error(e);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSuggestions([]);
      }
    };
    
    const timeoutId = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    addRecentSearch(searchQuery);
    setQuery("");
    setIsFocused(false);
    navigate(`/menu?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(query);
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md hidden md:block">
      <div className={`flex items-center bg-brand-lightgray rounded-full px-4 py-2 border-2 transition-colors ${isFocused ? 'border-brand-saffron bg-white' : 'border-transparent'}`}>
        <Search className="w-5 h-5 text-brand-gray mr-2" />
        <input
          type="text"
          placeholder="Search for biryani, dosa..."
          className="bg-transparent border-none outline-none w-full text-sm font-medium text-brand-charcoal placeholder:text-brand-gray/60"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
        />
        {query && (
          <button onClick={() => setQuery("")} className="p-1 hover:bg-brand-charcoal/5 rounded-full">
            <X className="w-4 h-4 text-brand-gray" />
          </button>
        )}
      </div>

      {isFocused && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-brand-charcoal/10 overflow-hidden z-50">
          
          {!query.trim() && (
            <div className="p-2">
              {recentSearches.length > 0 && (
                <div className="mb-4">
                  <div className="flex justify-between items-center px-3 py-2">
                    <span className="text-xs font-bold text-brand-gray uppercase">Recent Searches</span>
                    <button onClick={clearRecentSearches} className="text-xs font-semibold text-brand-saffron">Clear All</button>
                  </div>
                  {recentSearches.map(term => (
                    <div key={term} className="flex items-center justify-between hover:bg-brand-lightgray rounded-xl px-3 py-2 group cursor-pointer" onClick={() => handleSearch(term)}>
                      <div className="flex items-center gap-3">
                        <History className="w-4 h-4 text-brand-gray" />
                        <span className="text-sm font-medium text-brand-charcoal">{term}</span>
                      </div>
                      <button onClick={(e) => { e.stopPropagation(); removeRecentSearch(term); }} className="p-1 opacity-0 group-hover:opacity-100 hover:text-brand-red">
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              
              <div>
                <div className="px-3 py-2">
                  <span className="text-xs font-bold text-brand-gray uppercase">Popular</span>
                </div>
                {["Chicken Biryani", "Filter Coffee", "Masala Dosa", "Chicken 65"].map(term => (
                  <div key={term} className="flex items-center gap-3 hover:bg-brand-lightgray rounded-xl px-3 py-2 cursor-pointer" onClick={() => handleSearch(term)}>
                    <TrendingUp className="w-4 h-4 text-brand-saffron" />
                    <span className="text-sm font-medium text-brand-charcoal">{term}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isSearching && (
            <div className="p-4 text-center">
              <div className="animate-spin w-6 h-6 border-2 border-brand-saffron border-t-transparent rounded-full mx-auto mb-2"></div>
              <p className="text-sm text-brand-gray">Searching...</p>
            </div>
          )}
          {!isSearching && suggestions.length > 0 && (
            <div className="p-2">
              <div className="px-3 py-2">
                <span className="text-xs font-bold text-brand-gray uppercase">Suggestions</span>
              </div>
              {suggestions.map(food => (
                <div 
                  key={food.id} 
                  className="flex items-center gap-3 hover:bg-brand-lightgray rounded-xl px-3 py-2 cursor-pointer" 
                  onClick={() => {
                    addRecentSearch(query);
                    setIsFocused(false);
                    setQuery("");
                    navigate(`/menu/${food.id}`);
                  }}
                >
                  <div className="w-12 h-12 rounded-lg bg-brand-lightgray overflow-hidden shrink-0">
                    <ImageWithFallback src={food.image} alt={food.name} imageClassName="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-brand-charcoal">{food.name}</p>
                    <p className="text-xs text-brand-gray capitalize">{food.category}</p>
                  </div>
                </div>
              ))}
              <div 
                className="mt-2 flex items-center justify-center gap-2 p-3 bg-brand-saffron/5 hover:bg-brand-saffron/10 text-brand-saffron font-bold text-sm cursor-pointer rounded-xl transition-colors"
                onClick={() => handleSearch(query)}
              >
                <Search className="w-4 h-4" /> View all results for "{query}"
              </div>
            </div>
          )}

          {!isSearching && query.trim().length > 1 && suggestions.length === 0 && (
            <div className="p-8 text-center text-brand-gray">
              <ChefHat className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No exact matches found</p>
              <button onClick={() => handleSearch(query)} className="text-brand-saffron font-semibold text-sm mt-2 hover:underline">
                Search full menu anyway
              </button>
            </div>
          )}
          
        </div>
      )}
    </div>
  );
}
