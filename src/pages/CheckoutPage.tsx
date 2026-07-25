import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cart.store";
import { useAuthStore } from "@/store/auth.store";
import { orderService } from "@/services/order.service";
import { useAddressStore } from "@/store/address.store";
import { useTitle } from "@/hooks/useTitle";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/lib/utils";
import { Address } from "@/types";

const addressSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  phoneNumber: z.string().min(10, "Valid phone number required"),
  houseNumber: z.string().min(1, "House/Flat number is required"),
  street: z.string().min(3, "Street is required"),
  area: z.string().min(3, "Area is required"),
  city: z.string().min(3, "City is required"),
  pincode: z.string().min(6, "Valid pincode required"),
  landmark: z.string().optional(),
  deliveryInstructions: z.string().optional(),
  label: z.enum(["HOME", "WORK", "OTHER"]),
});

type AddressFormValues = z.infer<typeof addressSchema>;

export default function CheckoutPage() {
  useTitle("Checkout | Madras Table");
  const navigate = useNavigate();
  const { items, getTotals, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const { addresses, addAddress, getDefaultAddress } = useAddressStore();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedAddressId, setSelectedAddressId] = useState<string>(getDefaultAddress()?.id || "");
  const [isAddingNewAddress, setIsAddingNewAddress] = useState(false);
  const [addressData, setAddressData] = useState<Address | null>(getDefaultAddress() || null);
  const [deliveryMethod, setDeliveryMethod] = useState<"standard" | "priority">("standard");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "upi" | "card">("cod");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const { subtotal, deliveryFee: baseDeliveryFee, tax, discount } = getTotals();
  
  // Adjusted delivery fee if priority is selected
  const deliveryFee = deliveryMethod === "priority" ? baseDeliveryFee + 40 : baseDeliveryFee;
  const total = Math.max(0, subtotal + deliveryFee + tax - discount);

  const { register, handleSubmit, formState: { errors } } = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      fullName: user?.fullName || "",
      phoneNumber: user?.phoneNumber || "",
      label: "HOME",
    }
  });

  if (items.length === 0 && !isPlacingOrder) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Button onClick={() => navigate('/menu')}>Go to Menu</Button>
      </div>
    );
  }

  const onAddressSubmit = (data: AddressFormValues) => {
    const newAddress: Address = {
      id: `ADDR-${Date.now()}`,
      ...data,
      isDefault: addresses.length === 0
    };
    addAddress(newAddress);
    setAddressData(newAddress);
    setSelectedAddressId(newAddress.id);
    setIsAddingNewAddress(false);
    setStep(2);
  };

  const handleSelectExistingAddress = () => {
    const addr = addresses.find(a => a.id === selectedAddressId);
    if (addr) {
      setAddressData(addr);
      setStep(2);
    }
  };

  const handlePlaceOrder = async () => {
    if (!addressData) return;
    
    setIsPlacingOrder(true);
    try {
      const order = await orderService.createOrder({
        userId: user?.id || "guest",
        items: items.map(i => ({
          foodId: i.food.id,
          name: i.food.name,
          quantity: i.quantity,
          price: i.food.price,
          selectedVariant: i.selectedVariant?.name,
          selectedAddons: i.selectedAddons.map(a => a.name)
        })),
        deliveryAddress: addressData,
        subtotal,
        tax,
        deliveryFee,
        discount,
        total
      });
      
      clearCart();
      navigate(`/order-success/${order.id}`);
    } catch (error) {
      console.error(error);
      setIsPlacingOrder(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <h1 className="text-3xl font-outfit font-bold text-brand-charcoal mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Left: Steps */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Step 1: Address */}
          <div className={`bg-white rounded-2xl border ${step === 1 ? 'border-brand-saffron shadow-md' : 'border-brand-charcoal/10'} p-6 transition-all`}>
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step === 1 ? 'bg-brand-saffron text-white' : step > 1 ? 'bg-brand-green text-white' : 'bg-brand-lightgray text-brand-gray'}`}>
                {step > 1 ? <CheckCircle2 className="w-5 h-5" /> : "1"}
              </div>
              <h2 className="text-xl font-outfit font-bold text-brand-charcoal flex-1">Delivery Address</h2>
              {step > 1 && <button onClick={() => setStep(1)} className="text-brand-saffron text-sm font-semibold">Edit</button>}
            </div>

            {step === 1 && (
              <div className="space-y-6">
                {!isAddingNewAddress && addresses.length > 0 && (
                  <div className="space-y-4">
                    <div className="grid gap-4">
                      {addresses.map(addr => (
                        <label key={addr.id} className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${selectedAddressId === addr.id ? 'border-brand-saffron bg-brand-saffron/5' : 'border-brand-charcoal/10'}`}>
                          <input 
                            type="radio" 
                            name="address" 
                            checked={selectedAddressId === addr.id}
                            onChange={() => setSelectedAddressId(addr.id)}
                            className="mt-1 w-4 h-4 text-brand-saffron focus:ring-brand-saffron"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-bold text-brand-charcoal">{addr.fullName}</span>
                              <span className="bg-brand-charcoal/10 text-brand-charcoal text-[10px] font-bold px-2 py-0.5 rounded-full">{addr.label}</span>
                            </div>
                            <p className="text-sm text-brand-gray">{addr.houseNumber}, {addr.street}</p>
                            <p className="text-sm text-brand-gray">{addr.area}, {addr.city} - {addr.pincode}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                    <div className="flex gap-4">
                      <Button onClick={handleSelectExistingAddress} disabled={!selectedAddressId}>Deliver Here</Button>
                      <Button variant="outline" onClick={() => setIsAddingNewAddress(true)}>Add New Address</Button>
                    </div>
                  </div>
                )}

                {(isAddingNewAddress || addresses.length === 0) && (
                  <form onSubmit={handleSubmit(onAddressSubmit)} className="space-y-4 bg-brand-lightgray/50 p-4 rounded-xl">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-bold text-brand-charcoal">Add New Address</h3>
                      {addresses.length > 0 && <button type="button" onClick={() => setIsAddingNewAddress(false)} className="text-sm text-brand-saffron font-semibold">Cancel</button>}
                    </div>
                    <div className="flex gap-4 mb-4">
                      {["HOME", "WORK", "OTHER"].map(label => (
                        <label key={label} className="flex items-center gap-2 text-sm cursor-pointer">
                          <input type="radio" value={label} {...register("label")} className="text-brand-saffron focus:ring-brand-saffron" /> {label}
                        </label>
                      ))}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Input placeholder="Full Name *" {...register("fullName")} className={errors.fullName ? "border-brand-red bg-white" : "bg-white"} />
                        {errors.fullName && <p className="text-brand-red text-xs mt-1">{errors.fullName.message}</p>}
                      </div>
                      <div>
                        <Input placeholder="Phone Number *" {...register("phoneNumber")} className={errors.phoneNumber ? "border-brand-red bg-white" : "bg-white"} />
                        {errors.phoneNumber && <p className="text-brand-red text-xs mt-1">{errors.phoneNumber.message}</p>}
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Input placeholder="House/Flat No *" {...register("houseNumber")} className={errors.houseNumber ? "border-brand-red bg-white" : "bg-white"} />
                        {errors.houseNumber && <p className="text-brand-red text-xs mt-1">{errors.houseNumber.message}</p>}
                      </div>
                      <div>
                        <Input placeholder="Street/Road Name *" {...register("street")} className={errors.street ? "border-brand-red bg-white" : "bg-white"} />
                        {errors.street && <p className="text-brand-red text-xs mt-1">{errors.street.message}</p>}
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-1">
                        <Input placeholder="Area *" {...register("area")} className={errors.area ? "border-brand-red bg-white" : "bg-white"} />
                        {errors.area && <p className="text-brand-red text-xs mt-1">{errors.area.message}</p>}
                      </div>
                      <div className="sm:col-span-1">
                        <Input placeholder="City *" {...register("city")} className={errors.city ? "border-brand-red bg-white" : "bg-white"} />
                        {errors.city && <p className="text-brand-red text-xs mt-1">{errors.city.message}</p>}
                      </div>
                      <div className="sm:col-span-1">
                        <Input placeholder="Pincode *" {...register("pincode")} className={errors.pincode ? "border-brand-red bg-white" : "bg-white"} />
                        {errors.pincode && <p className="text-brand-red text-xs mt-1">{errors.pincode.message}</p>}
                      </div>
                    </div>
                    <div>
                      <Input placeholder="Landmark (Optional)" {...register("landmark")} className="bg-white" />
                    </div>
                    <div>
                      <Input placeholder="Delivery Instructions (Optional)" {...register("deliveryInstructions")} className="bg-white" />
                    </div>
                    <Button type="submit" size="lg" className="w-full sm:w-auto">Save and Deliver Here</Button>
                  </form>
                )}
              </div>
            )}

            {step > 1 && addressData && (
              <div className="pl-11 text-brand-gray text-sm">
                <p className="font-semibold text-brand-charcoal mb-1">{addressData.fullName} <span className="text-brand-gray font-normal">({addressData.phoneNumber})</span></p>
                <p>{addressData.houseNumber}, {addressData.street}, {addressData.area}</p>
                <p>{addressData.city} - {addressData.pincode}</p>
              </div>
            )}
          </div>

          {/* Step 2: Delivery */}
          <div className={`bg-white rounded-2xl border ${step === 2 ? 'border-brand-saffron shadow-md' : 'border-brand-charcoal/10'} p-6 transition-all`}>
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step === 2 ? 'bg-brand-saffron text-white' : step > 2 ? 'bg-brand-green text-white' : 'bg-brand-lightgray text-brand-gray'}`}>
                {step > 2 ? <CheckCircle2 className="w-5 h-5" /> : "2"}
              </div>
              <h2 className="text-xl font-outfit font-bold text-brand-charcoal flex-1">Delivery Options</h2>
              {step > 2 && <button onClick={() => setStep(2)} className="text-brand-saffron text-sm font-semibold">Edit</button>}
            </div>

            {step === 2 && (
              <div className="space-y-4">
                <label className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${deliveryMethod === "standard" ? 'border-brand-saffron bg-brand-saffron/5' : 'border-brand-charcoal/10'}`}>
                  <input 
                    type="radio" 
                    name="delivery" 
                    checked={deliveryMethod === "standard"}
                    onChange={() => setDeliveryMethod("standard")}
                    className="mt-1 w-4 h-4 text-brand-saffron focus:ring-brand-saffron"
                  />
                  <div className="flex-1">
                    <span className="font-semibold block text-brand-charcoal">Standard Delivery</span>
                    <span className="text-brand-gray text-sm">Usually delivered in 45-60 mins</span>
                  </div>
                  <span className="font-semibold">{baseDeliveryFee === 0 ? "Free" : formatCurrency(baseDeliveryFee)}</span>
                </label>
                
                <label className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${deliveryMethod === "priority" ? 'border-brand-saffron bg-brand-saffron/5' : 'border-brand-charcoal/10'}`}>
                  <input 
                    type="radio" 
                    name="delivery" 
                    checked={deliveryMethod === "priority"}
                    onChange={() => setDeliveryMethod("priority")}
                    className="mt-1 w-4 h-4 text-brand-saffron focus:ring-brand-saffron"
                  />
                  <div className="flex-1">
                    <span className="font-semibold block text-brand-charcoal">Priority Delivery</span>
                    <span className="text-brand-gray text-sm">Delivered directly to you in 30-45 mins</span>
                  </div>
                  <span className="font-semibold">+{formatCurrency(40)}</span>
                </label>
                <Button onClick={() => setStep(3)}>Continue to Payment</Button>
              </div>
            )}
            {step > 2 && (
              <div className="pl-11 text-brand-gray text-sm">
                <p className="font-medium text-brand-charcoal capitalize">{deliveryMethod} Delivery</p>
              </div>
            )}
          </div>

          {/* Step 3: Payment */}
          <div className={`bg-white rounded-2xl border ${step === 3 ? 'border-brand-saffron shadow-md' : 'border-brand-charcoal/10'} p-6 transition-all`}>
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step === 3 ? 'bg-brand-saffron text-white' : step > 3 ? 'bg-brand-green text-white' : 'bg-brand-lightgray text-brand-gray'}`}>
                {step > 3 ? <CheckCircle2 className="w-5 h-5" /> : "3"}
              </div>
              <h2 className="text-xl font-outfit font-bold text-brand-charcoal flex-1">Payment Options</h2>
            </div>

            {step === 3 && (
              <div className="space-y-4">
                <div className="bg-brand-lightgray/50 rounded-xl p-4 text-sm text-brand-gray mb-4">
                  Note: This is Phase 1. Payment is simulated. Real payment gateways will be integrated in the next phase.
                </div>
                
                <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${paymentMethod === "upi" ? 'border-brand-saffron bg-brand-saffron/5' : 'border-brand-charcoal/10'}`}>
                  <input type="radio" checked={paymentMethod === "upi"} onChange={() => setPaymentMethod("upi")} className="w-4 h-4 text-brand-saffron" />
                  <span className="font-semibold text-brand-charcoal">UPI</span>
                </label>
                
                <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${paymentMethod === "card" ? 'border-brand-saffron bg-brand-saffron/5' : 'border-brand-charcoal/10'}`}>
                  <input type="radio" checked={paymentMethod === "card"} onChange={() => setPaymentMethod("card")} className="w-4 h-4 text-brand-saffron" />
                  <span className="font-semibold text-brand-charcoal">Credit / Debit Card</span>
                </label>
                
                <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${paymentMethod === "cod" ? 'border-brand-saffron bg-brand-saffron/5' : 'border-brand-charcoal/10'}`}>
                  <input type="radio" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} className="w-4 h-4 text-brand-saffron" />
                  <span className="font-semibold text-brand-charcoal">Cash on Delivery</span>
                </label>
                
                <Button onClick={() => setStep(4)}>Review Order</Button>
              </div>
            )}
            {step > 3 && (
              <div className="pl-11 text-brand-gray text-sm">
                <p className="font-medium text-brand-charcoal uppercase">{paymentMethod}</p>
              </div>
            )}
          </div>

        </div>

        {/* Right: Order Summary */}
        <div className="bg-brand-lightgray rounded-2xl p-6 flex flex-col sticky top-24">
          <h2 className="font-outfit font-bold text-xl mb-4">Order Summary</h2>
          
          <div className="flex flex-col gap-3 mb-6 max-h-[30vh] overflow-y-auto pr-2 scrollbar-hide">
            {items.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <div className="flex gap-2 text-brand-charcoal font-medium">
                  <span className="text-brand-gray">{item.quantity}x</span>
                  <span className="line-clamp-1">{item.food.name}</span>
                </div>
                <span className="font-medium text-brand-charcoal shrink-0 ml-2">{formatCurrency(item.totalPrice)}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 text-sm mb-6 border-b border-brand-charcoal/10 pb-6 border-t pt-6">
            <div className="flex justify-between text-brand-gray">
              <span>Item Total</span>
              <span className="font-medium text-brand-charcoal">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-brand-gray">
              <span>Delivery Fee</span>
              <span className="font-medium text-brand-charcoal">{deliveryFee === 0 ? <span className="text-brand-green">Free</span> : formatCurrency(deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-brand-gray">
              <span>Taxes</span>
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
            className="w-full text-lg gap-2 shadow-lg" 
            disabled={step !== 4 || isPlacingOrder}
            onClick={handlePlaceOrder}
          >
            {isPlacingOrder ? (
              <span className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</span>
            ) : (
              <span className="flex items-center gap-2 justify-center w-full">Place Order <ArrowRight className="w-5 h-5" /></span>
            )}
          </Button>
          
          {step !== 4 && (
            <p className="text-center text-xs text-brand-gray mt-4">Complete all steps to place order</p>
          )}
        </div>
      </div>
    </div>
  );
}
