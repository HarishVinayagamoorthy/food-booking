import { useLocation, useNavigate } from "react-router-dom";
import { useCartStore } from "@/store/cart.store";
import { formatCurrency } from "@/lib/utils";
import { ShoppingBag, ArrowRight } from "lucide-react";

export function MobileCartFooter() {
  const { items, getTotals } = useCartStore();
  const location = useLocation();
  const navigate = useNavigate();

  // Hide on cart and checkout pages, or if cart is empty
  if (items.length === 0 || location.pathname === '/cart' || location.pathname === '/checkout') {
    return null;
  }

  const { total } = getTotals();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 z-50 bg-white border-t border-brand-charcoal/10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] safe-area-pb">
      <button 
        onClick={() => navigate('/cart')}
        className="w-full bg-brand-charcoal text-white rounded-xl p-4 flex items-center justify-between shadow-lg"
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            <div className="absolute -top-1.5 -right-1.5 bg-brand-saffron text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {itemCount}
            </div>
          </div>
          <div className="flex flex-col items-start leading-tight">
            <span className="text-xs text-brand-lightgray/80 uppercase font-bold tracking-wider">Total</span>
            <span className="font-outfit font-bold">{formatCurrency(total)}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 font-semibold">
          View Cart <ArrowRight className="w-4 h-4" />
        </div>
      </button>
    </div>
  );
}
