import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, ArrowRight, ShoppingBag, Plus, Minus, Tag, CheckCircle2 } from "lucide-react";
import { useCartStore } from "@/store/cart.store";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/lib/utils";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { FREE_DELIVERY_THRESHOLD } from "@/utils/price";

import { promotionService } from "@/services/promotion.service";
import toast from "react-hot-toast";
import { useTitle } from "@/hooks/useTitle";

export default function CartPage() {
  useTitle("Your Cart | Madras Table");
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, clearCart, getTotals, appliedCoupon, setAppliedCoupon } = useCartStore();
  const [couponInput, setCouponInput] = useState(appliedCoupon?.code || "");
  const [applying, setApplying] = useState(false);

  const { subtotal, deliveryFee, tax, discount, total } = getTotals();
  const amountForFreeDelivery = FREE_DELIVERY_THRESHOLD - subtotal;
  
  const hasUnavailableItems = items.some(item => item.food.isAvailable === false);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    
    setApplying(true);
    try {
      const result = await promotionService.validateCoupon(couponInput, subtotal);
      if (result.valid) {
        setAppliedCoupon(result);
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    } catch (err) {
      toast.error("Failed to apply coupon");
    } finally {
      setApplying(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    toast.success("Coupon removed");
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center flex flex-col items-center">
        <div className="w-24 h-24 bg-brand-lightgray rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-12 h-12 text-brand-gray/40" />
        </div>
        <h2 className="text-3xl font-outfit font-bold text-brand-charcoal mb-4">Your cart is waiting for something delicious.</h2>
        <p className="text-brand-gray mb-8 max-w-md mx-auto">Explore our menu and add your favorite Chennai dishes to start your order.</p>
        <Button size="lg" onClick={() => navigate('/menu')}>Explore Menu</Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <h1 className="text-3xl font-outfit font-bold text-brand-charcoal mb-8">Your Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {amountForFreeDelivery > 0 ? (
            <div className="bg-brand-saffron/10 border border-brand-saffron/20 rounded-xl p-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-saffron/20 flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4 text-brand-saffron" />
              </div>
              <p className="text-sm font-medium text-brand-charcoal">
                Add <span className="font-bold text-brand-saffron">{formatCurrency(amountForFreeDelivery)}</span> more for free delivery
              </p>
            </div>
          ) : (
            <div className="bg-brand-green/10 border border-brand-green/20 rounded-xl p-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-green/20 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-brand-green" />
              </div>
              <p className="text-sm font-medium text-brand-charcoal">
                Yay! You have unlocked <span className="font-bold text-brand-green">Free Delivery</span>
              </p>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-brand-charcoal/10 overflow-hidden shadow-sm divide-y divide-brand-charcoal/5">
            {items.map((item) => (
              <div key={item.id} className={`p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 ${item.food.isAvailable === false ? 'opacity-60 bg-brand-lightgray/30' : ''}`}>
                <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl overflow-hidden bg-brand-lightgray">
                  <ImageWithFallback src={item.food.image} alt={item.food.name} className={item.food.isAvailable === false ? 'grayscale' : ''} imageClassName="object-cover" />
                </div>
                
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start gap-4 mb-1">
                    <h3 className="font-outfit font-semibold text-lg text-brand-charcoal">{item.food.name}</h3>
                    <div className="font-bold text-brand-charcoal shrink-0">{formatCurrency(item.totalPrice)}</div>
                  </div>
                  
                  {(item.selectedVariant || item.selectedAddons.length > 0) && (
                    <div className="text-sm text-brand-gray mb-3 flex flex-wrap gap-x-2">
                      {item.selectedVariant && <span>• {item.selectedVariant.name}</span>}
                      {item.selectedAddons.map(a => <span key={a.id}>• {a.name}</span>)}
                    </div>
                  )}

                  {item.specialInstructions && (
                    <div className="text-sm text-brand-gray italic bg-brand-lightgray p-2 rounded mb-3">
                      "{item.specialInstructions}"
                    </div>
                  )}

                  {item.food.isAvailable === false && (
                    <div className="text-sm font-semibold text-brand-red mb-3">
                      Currently Unavailable
                    </div>
                  )}
                  
                  <div className="mt-auto flex items-center justify-between">
                    <div className={`flex items-center gap-3 bg-brand-lightgray rounded-lg p-1 ${item.food.isAvailable === false ? 'opacity-50 pointer-events-none' : ''}`}>
                      <button 
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="w-8 h-8 flex items-center justify-center font-medium hover:bg-white rounded-md transition-colors"
                      ><Minus className="w-3.5 h-3.5" /></button>
                      <span className="w-4 text-center font-bold text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center font-medium hover:bg-white rounded-md transition-colors"
                      ><Plus className="w-3.5 h-3.5" /></button>
                    </div>
                    
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-brand-gray hover:text-brand-red transition-colors flex items-center gap-1 text-sm font-medium"
                    >
                      <Trash2 className="w-4 h-4" /> <span className="hidden sm:inline">Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button onClick={clearCart} className="text-brand-gray hover:text-brand-charcoal text-sm font-semibold self-start ml-2 underline-offset-4 hover:underline">
            Clear all items
          </button>
        </div>

        {/* Order Summary & Checkout */}
        <div className="bg-brand-lightgray rounded-2xl p-6 flex flex-col sticky top-24">
          <h2 className="font-outfit font-bold text-xl mb-6">Order Summary</h2>
          
          <form onSubmit={handleApplyCoupon} className="flex gap-2 mb-6">
            <div className="relative flex-1">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray" />
              <Input 
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Have a coupon?"
                className="pl-9 bg-white border-transparent focus-visible:ring-brand-charcoal/20 focus-visible:border-transparent uppercase"
              />
            </div>
            {appliedCoupon?.valid ? (
              <Button type="button" variant="outline" onClick={handleRemoveCoupon}>Remove</Button>
            ) : (
              <Button type="submit" variant="secondary" disabled={!couponInput.trim() || applying} className="bg-brand-charcoal text-white hover:bg-brand-charcoal/90">
                {applying ? "Applying..." : "Apply"}
              </Button>
            )}
          </form>
          
          {appliedCoupon?.valid && (
            <div className="bg-brand-saffron/10 border border-brand-saffron/20 rounded-lg p-3 text-sm text-brand-charcoal font-medium mb-6 flex justify-between items-center">
              <span>Coupon <b>{appliedCoupon.code}</b> applied!</span>
            </div>
          )}

          <div className="flex flex-col gap-3 text-sm mb-6 border-b border-brand-charcoal/10 pb-6">
            <div className="flex justify-between text-brand-gray">
              <span>Item Total</span>
              <span className="font-medium text-brand-charcoal">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-brand-gray">
              <span>Delivery Fee</span>
              <span className="font-medium text-brand-charcoal">{deliveryFee === 0 ? <span className="text-brand-green">Free</span> : formatCurrency(deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-brand-gray">
              <span>Taxes (5% GST)</span>
              <span className="font-medium text-brand-charcoal">{formatCurrency(tax)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-brand-green font-medium">
                <span>Discount</span>
                <span>-{formatCurrency(discount)}</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center font-outfit font-bold text-xl mb-8">
            <span>Grand Total</span>
            <span>{formatCurrency(total)}</span>
          </div>

          <Button 
            size="lg" 
            className="w-full text-lg gap-2" 
            onClick={() => navigate('/checkout')}
            disabled={hasUnavailableItems}
          >
            {hasUnavailableItems ? "Remove unavailable items" : "Proceed to Checkout"} <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
