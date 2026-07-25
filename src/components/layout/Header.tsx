import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, MapPin, User, Search, Heart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cart.store";
import { useLocationStore, MOCK_LOCATIONS } from "@/store/location.store";
import { SearchBar } from "@/components/common/SearchBar";

export default function Header() {
  const navigate = useNavigate();
  const cartItems = useCartStore(state => state.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const { currentLocation, setLocation } = useLocationStore();
  const [isLocationMenuOpen, setIsLocationMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-[72px] bg-white border-b border-brand-charcoal/10 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-full flex items-center justify-between">
          
          {/* Left: Logo & Location (Desktop) */}
          <div className="flex items-center gap-8">
            <Link to="/" className="font-outfit font-bold text-2xl text-brand-charcoal flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-brand-saffron text-white flex items-center justify-center text-lg">M</span>
              <span className="hidden sm:block">Madras Table</span>
            </Link>

            <div className="hidden lg:flex items-center gap-2 relative">
              <div 
                className="flex items-center gap-1.5 cursor-pointer hover:bg-brand-lightgray px-3 py-1.5 rounded-full transition-colors"
                onClick={() => setIsLocationMenuOpen(!isLocationMenuOpen)}
              >
                <MapPin className="w-4 h-4 text-brand-saffron" />
                <div className="flex flex-col">
                  <span className="text-[10px] text-brand-gray font-bold uppercase leading-none">Delivering to</span>
                  <span className="text-sm font-semibold text-brand-charcoal leading-tight">{currentLocation}</span>
                </div>
              </div>

              {isLocationMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-brand-charcoal/10 shadow-xl rounded-xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-brand-charcoal/5 mb-2">
                    <p className="text-xs font-bold text-brand-gray uppercase">Select Location</p>
                  </div>
                  {MOCK_LOCATIONS.map(loc => (
                    <button
                      key={loc}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-brand-lightgray transition-colors ${currentLocation === loc ? 'font-bold text-brand-saffron' : 'text-brand-charcoal'}`}
                      onClick={() => {
                        setLocation(loc);
                        setIsLocationMenuOpen(false);
                      }}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Middle: Desktop Nav & Search */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 flex-1 justify-center px-8">
            <Link to="/menu" className="text-sm font-semibold text-brand-charcoal hover:text-brand-saffron transition-colors">Menu</Link>
            <Link to="/menu?offers=true" className="text-sm font-semibold text-brand-charcoal hover:text-brand-saffron transition-colors">Offers</Link>
            <div className="flex-1 max-w-md">
              <SearchBar />
            </div>
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button onClick={() => navigate('/menu')} className="lg:hidden p-2 text-brand-charcoal hover:bg-brand-lightgray rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            
            <button onClick={() => navigate('/favorites')} className="hidden sm:flex p-2 text-brand-charcoal hover:bg-brand-lightgray rounded-full transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            
            <button onClick={() => navigate('/login')} className="hidden sm:flex items-center gap-2 p-2 text-brand-charcoal hover:bg-brand-lightgray rounded-full transition-colors">
              <User className="w-5 h-5" />
            </button>

            <button 
              onClick={() => navigate('/cart')}
              className="flex items-center gap-2 bg-brand-charcoal text-white px-4 py-2 rounded-full hover:bg-brand-charcoal/90 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && <span className="font-semibold text-sm">{cartCount}</span>}
            </button>

            <button 
              className="lg:hidden p-2 text-brand-charcoal"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-[100] flex flex-col lg:hidden">
          <div className="flex justify-between items-center p-4 border-b border-brand-charcoal/10">
            <span className="font-outfit font-bold text-xl">Menu</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
              <X className="w-6 h-6 text-brand-charcoal" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
            <div className="bg-brand-lightgray p-4 rounded-xl mb-4">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-brand-saffron" />
                <span className="font-bold text-brand-gray text-sm uppercase">Delivering to</span>
              </div>
              <select 
                className="w-full bg-white border border-brand-charcoal/10 rounded-lg p-2 font-semibold"
                value={currentLocation}
                onChange={(e) => setLocation(e.target.value)}
              >
                {MOCK_LOCATIONS.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-semibold p-4 rounded-xl hover:bg-brand-lightgray">Home</Link>
            <Link to="/menu" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-semibold p-4 rounded-xl hover:bg-brand-lightgray">Explore Menu</Link>
            <Link to="/orders" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-semibold p-4 rounded-xl hover:bg-brand-lightgray">My Orders</Link>
            <Link to="/favorites" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-semibold p-4 rounded-xl hover:bg-brand-lightgray">Favorites</Link>
            <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-semibold p-4 rounded-xl hover:bg-brand-lightgray">Profile</Link>
          </div>
          <div className="p-4 border-t border-brand-charcoal/10">
            <Button className="w-full" onClick={() => { setIsMobileMenuOpen(false); navigate('/login'); }}>Login / Register</Button>
          </div>
        </div>
      )}
    </>
  );
}
