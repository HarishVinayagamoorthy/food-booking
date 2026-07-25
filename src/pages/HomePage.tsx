import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Star, Clock, ShieldCheck, Leaf } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FoodCard } from "@/components/food/FoodCard";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import dessertsImg from "@/assets/images/categories/desserts.png";
import breakfastImg from "@/assets/images/categories/breakfast.png";
import textureImg from "@/assets/images/food/malabar_parotta.png";
import heroImg from "@/assets/images/hero/madras-table-hero.png";
import { foodService } from "@/services/food.service";
import { FoodItem, Category } from "@/types";
import { useCartStore } from "@/store/cart.store";
import { RecentlyViewedSection } from "@/components/food/RecentlyViewedSection";
import { useTitle } from "@/hooks/useTitle";

export default function HomePage() {
  useTitle("Madras Table | Local Flavours. Made Fresh. Delivered Fast.");
  const navigate = useNavigate();
  const [categories, setCategories] = useState<{ name: Category; image: string }[]>([]);
  const [cravings, setCravings] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [allFoods, allCategories] = await Promise.all([
          foodService.getFoods(),
          foodService.getCategories(),
        ]);
        
        setCategories(allCategories);
        
        // Pick specific items for cravings
        const cravingSlugs = ["chennai-chicken-biryani", "classic-masala-dosa", "chicken-65", "mutton-kothu-parotta", "paneer-butter-masala", "south-indian-filter-coffee"];
        const matchedCravings = allFoods.filter(f => cravingSlugs.includes(f.slug));
        setCravings(matchedCravings);
      } catch (error) {
        console.error("Failed to load home data", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleAddToCart = (food: FoodItem) => {
    addItem(food, 1, food.variants?.[0], [], "");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-brand-saffron border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden bg-brand-cream">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="z-10 flex flex-col items-start">
            <h1 className="text-4xl lg:text-6xl font-outfit font-bold text-brand-charcoal leading-[1.15] mb-6">
              Good food has a way of bringing everyone together.
            </h1>
            <p className="text-lg text-brand-gray mb-8 max-w-lg leading-relaxed">
              From comforting South Indian classics to indulgent favourites, discover freshly prepared food made for every kind of craving.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button size="lg" onClick={() => navigate('/menu')} className="gap-2">
                Explore the Menu <ArrowRight className="w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => {
                document.getElementById('cravings')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                View Today's Specials
              </Button>
            </div>
          </div>
          <div className="relative z-10 hidden lg:block">
            <div className="relative w-full aspect-square rounded-full overflow-hidden shadow-2xl border-[12px] border-white">
              <ImageWithFallback 
                src={heroImg} 
                alt="South Indian Feast"
                loading="eager"
                optimizeWidth={1200}
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4">
              <div className="bg-brand-saffron/10 p-3 rounded-full text-brand-saffron">
                <Star className="w-6 h-6 fill-brand-saffron" />
              </div>
              <div>
                <p className="font-outfit font-bold text-lg leading-none">4.8/5</p>
                <p className="text-sm text-brand-gray">Based on 2000+ reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-outfit font-bold text-brand-charcoal mb-2">What are you craving?</h2>
              <p className="text-brand-gray">Explore our menu by category</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {categories.map((category) => (
              <Link 
                key={category.name} 
                to={`/menu?category=${encodeURIComponent(category.name)}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] flex items-end p-4 shadow-sm"
              >
                <ImageWithFallback 
                  src={category.image} 
                  alt={category.name} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <h3 className="relative z-10 text-white font-outfit font-bold text-xl">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Today's Cravings */}
      <section id="cravings" className="py-16 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-outfit font-bold text-brand-charcoal mb-2">Today's Cravings</h2>
              <p className="text-brand-gray">The dishes everyone is ordering right now</p>
            </div>
            <Link to="/menu" className="hidden sm:flex items-center gap-1 text-brand-saffron font-medium hover:underline">
              View full menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cravings.map(food => (
              <FoodCard key={food.id} food={food} onAddToCart={handleAddToCart} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
             <Button variant="outline" className="w-full" onClick={() => navigate('/menu')}>
                View full menu
             </Button>
          </div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-outfit font-bold text-brand-charcoal mb-8">Today's Offers</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-brand-charcoal rounded-2xl p-8 text-white relative overflow-hidden group">
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-medium mb-4 backdrop-blur-md">Weekend Feast</span>
                <h3 className="text-2xl font-outfit font-bold mb-2 max-w-[200px]">Get free dessert on orders above ₹500</h3>
                <p className="text-brand-lightgray/80 mb-6 max-w-[250px]">Use code MADRAS10 at checkout.</p>
                <Button variant="secondary" onClick={() => navigate('/menu')}>Order Now</Button>
              </div>
              <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                <ImageWithFallback src={dessertsImg} alt="Dessert" imageClassName="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal to-transparent" />
              </div>
            </div>
            
            <div className="bg-brand-saffron rounded-2xl p-8 text-white relative overflow-hidden group">
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-medium mb-4 backdrop-blur-md">Breakfast Combo</span>
                <h3 className="text-2xl font-outfit font-bold mb-2 max-w-[220px]">Start your morning with a classic</h3>
                <p className="text-white/90 mb-6 max-w-[250px]">Get 20% off on all South Indian breakfast items.</p>
                <Button variant="secondary" onClick={() => navigate('/menu?category=Breakfast')}>View Breakfast</Button>
              </div>
              <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                <ImageWithFallback src={breakfastImg} alt="Breakfast" imageClassName="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-saffron to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <RecentlyViewedSection />

      {/* Why Customers Love Us */}
      <section className="py-20 bg-brand-cream border-y border-brand-charcoal/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-outfit font-bold text-brand-charcoal mb-12">Why Customers Love Us</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 text-brand-saffron">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="font-outfit font-bold text-lg mb-2">Freshly Prepared</h3>
              <p className="text-brand-gray text-sm leading-relaxed">Every dish is made from scratch using handpicked ingredients daily.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 text-brand-saffron">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="font-outfit font-bold text-lg mb-2">Authentic Flavours</h3>
              <p className="text-brand-gray text-sm leading-relaxed">Traditional recipes passed down generations to preserve true taste.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 text-brand-saffron">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-outfit font-bold text-lg mb-2">Hygienically Packed</h3>
              <p className="text-brand-gray text-sm leading-relaxed">Safe, spill-proof packaging ensuring your food arrives hot and fresh.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 text-brand-saffron">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="font-outfit font-bold text-lg mb-2">Reliable Delivery</h3>
              <p className="text-brand-gray text-sm leading-relaxed">Fast and precise delivery so you never have to wait for your cravings.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-outfit font-bold text-brand-charcoal text-center mb-12">What Chennai is Saying</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-brand-cream p-6 rounded-2xl">
              <div className="flex gap-1 mb-4 text-brand-saffron">
                <Star className="w-4 h-4 fill-brand-saffron" /><Star className="w-4 h-4 fill-brand-saffron" /><Star className="w-4 h-4 fill-brand-saffron" /><Star className="w-4 h-4 fill-brand-saffron" /><Star className="w-4 h-4 fill-brand-saffron" />
              </div>
              <p className="text-brand-charcoal font-medium mb-6 italic">"That biryani tasted like something you would get at a great local hotel. Absolutely loved it. The packaging was top notch too."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-charcoal/10 flex items-center justify-center font-bold text-brand-charcoal">AK</div>
                <div>
                  <p className="font-bold text-sm">Arjun K.</p>
                  <p className="text-xs text-brand-gray">Anna Nagar</p>
                </div>
              </div>
            </div>
            <div className="bg-brand-cream p-6 rounded-2xl">
              <div className="flex gap-1 mb-4 text-brand-saffron">
                <Star className="w-4 h-4 fill-brand-saffron" /><Star className="w-4 h-4 fill-brand-saffron" /><Star className="w-4 h-4 fill-brand-saffron" /><Star className="w-4 h-4 fill-brand-saffron" /><Star className="w-4 h-4 fill-brand-saffron" />
              </div>
              <p className="text-brand-charcoal font-medium mb-6 italic">"The filter coffee arrived hot and the dosas were still incredibly crispy. It's hard to find good delivery for South Indian breakfast but Madras Table nailed it."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-charcoal/10 flex items-center justify-center font-bold text-brand-charcoal">SR</div>
                <div>
                  <p className="font-bold text-sm">Sneha R.</p>
                  <p className="text-xs text-brand-gray">Adyar</p>
                </div>
              </div>
            </div>
            <div className="bg-brand-cream p-6 rounded-2xl">
              <div className="flex gap-1 mb-4 text-brand-saffron">
                <Star className="w-4 h-4 fill-brand-saffron" /><Star className="w-4 h-4 fill-brand-saffron" /><Star className="w-4 h-4 fill-brand-saffron" /><Star className="w-4 h-4 fill-brand-saffron" /><Star className="w-4 h-4 fill-brand-saffron" />
              </div>
              <p className="text-brand-charcoal font-medium mb-6 italic">"Finally, a place that doesn't compromise on spice or flavor. The Mutton Kothu Parotta is phenomenal. Highly recommended!"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-charcoal/10 flex items-center justify-center font-bold text-brand-charcoal">PV</div>
                <div>
                  <p className="font-bold text-sm">Praveen V.</p>
                  <p className="text-xs text-brand-gray">T. Nagar</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant Story */}
      <section className="py-20 bg-brand-charcoal text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <ImageWithFallback src={textureImg} alt="Texture" imageClassName="object-cover" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-outfit font-bold mb-6">Rooted in Chennai.<br/>Made for everyone.</h2>
          <p className="text-lg text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
            Madras Table brings together the comfort of familiar South Indian flavours and the excitement of discovering something new. We believe in honest cooking, premium ingredients, and a dining experience that feels just like home.
          </p>
          <Button size="lg" variant="secondary" onClick={() => navigate('/menu')}>Taste the difference</Button>
        </div>
      </section>
    </div>
  );
}
