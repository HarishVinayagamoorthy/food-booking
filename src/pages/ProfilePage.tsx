import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LogOut, Heart, ShoppingBag, MapPin, Plus, Trash2, Edit2, CheckCircle2 } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { useAddressStore } from "@/store/address.store";
import { useTitle } from "@/hooks/useTitle";
import { Button } from "@/components/ui/Button";

export default function ProfilePage() {
  useTitle("My Profile | Madras Table");
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { addresses, setDefaultAddress, deleteAddress } = useAddressStore();
  const [activeTab, setActiveTab] = useState<"profile" | "addresses">("profile");

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Please log in to view your profile</h2>
        <Button onClick={() => navigate('/login')}>Login</Button>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
      <h1 className="text-3xl font-outfit font-bold text-brand-charcoal mb-8">My Account</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Nav */}
        <div className="w-full lg:w-64 shrink-0 flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab("profile")} 
            className={`p-4 rounded-xl flex items-center gap-3 font-semibold transition-colors ${activeTab === 'profile' ? 'bg-brand-charcoal text-white' : 'hover:bg-brand-lightgray text-brand-charcoal'}`}
          >
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              {user.fullName.charAt(0)}
            </div>
            Personal Info
          </button>
          
          <button 
            onClick={() => setActiveTab("addresses")} 
            className={`p-4 rounded-xl flex items-center gap-3 font-semibold transition-colors ${activeTab === 'addresses' ? 'bg-brand-charcoal text-white' : 'hover:bg-brand-lightgray text-brand-charcoal'}`}
          >
            <MapPin className="w-5 h-5" /> Saved Addresses
          </button>

          <Link to="/orders" className="p-4 rounded-xl flex items-center gap-3 font-semibold text-brand-charcoal hover:bg-brand-lightgray transition-colors">
            <ShoppingBag className="w-5 h-5" /> My Orders
          </Link>

          <Link to="/favorites" className="p-4 rounded-xl flex items-center gap-3 font-semibold text-brand-charcoal hover:bg-brand-lightgray transition-colors">
            <Heart className="w-5 h-5" /> Favorites
          </Link>

          <div className="h-px bg-brand-charcoal/10 my-4" />

          <button onClick={handleLogout} className="p-4 rounded-xl flex items-center gap-3 font-semibold text-brand-red hover:bg-brand-red/10 transition-colors">
            <LogOut className="w-5 h-5" /> Log Out
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          {activeTab === "profile" && (
            <div className="bg-white rounded-3xl border border-brand-charcoal/10 shadow-sm p-6 md:p-10">
              <h2 className="text-2xl font-outfit font-bold text-brand-charcoal mb-6">Personal Information</h2>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-brand-gray mb-2">Full Name</label>
                  <div className="bg-brand-lightgray p-3 rounded-lg text-brand-charcoal font-medium">{user.fullName}</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-gray mb-2">Email Address</label>
                  <div className="bg-brand-lightgray p-3 rounded-lg text-brand-charcoal font-medium">{user.email}</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-gray mb-2">Phone Number</label>
                  <div className="bg-brand-lightgray p-3 rounded-lg text-brand-charcoal font-medium">{user.phoneNumber || "Not provided"}</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "addresses" && (
            <div className="bg-white rounded-3xl border border-brand-charcoal/10 shadow-sm p-6 md:p-10">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-outfit font-bold text-brand-charcoal">Saved Addresses</h2>
                <Button variant="outline" size="sm" className="gap-2">
                  <Plus className="w-4 h-4" /> Add New
                </Button>
              </div>

              {addresses.length === 0 ? (
                <div className="text-center py-10 bg-brand-lightgray rounded-2xl">
                  <MapPin className="w-10 h-10 text-brand-gray/40 mx-auto mb-4" />
                  <p className="text-brand-charcoal font-medium">No saved addresses yet.</p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {addresses.map(address => (
                    <div key={address.id} className={`border-2 rounded-2xl p-5 relative transition-colors ${address.isDefault ? 'border-brand-saffron bg-brand-saffron/5' : 'border-brand-charcoal/10 hover:border-brand-charcoal/30'}`}>
                      {address.isDefault && (
                        <div className="absolute top-4 right-4 bg-brand-saffron text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Default
                        </div>
                      )}
                      <div className="inline-flex items-center gap-2 bg-brand-lightgray px-3 py-1 rounded-full text-xs font-bold text-brand-charcoal mb-3">
                        <MapPin className="w-3 h-3" /> {address.label}
                      </div>
                      <p className="font-bold text-brand-charcoal mb-1">{address.fullName} <span className="font-normal text-brand-gray">({address.phoneNumber})</span></p>
                      <p className="text-sm text-brand-gray mb-1">{address.houseNumber}, {address.street}</p>
                      <p className="text-sm text-brand-gray">{address.area}, {address.city} - {address.pincode}</p>
                      
                      <div className="flex items-center gap-3 mt-4 pt-4 border-t border-brand-charcoal/10">
                        <button className="text-sm font-semibold text-brand-gray hover:text-brand-charcoal flex items-center gap-1"><Edit2 className="w-4 h-4"/> Edit</button>
                        <button onClick={() => deleteAddress(address.id)} className="text-sm font-semibold text-brand-gray hover:text-brand-red flex items-center gap-1"><Trash2 className="w-4 h-4"/> Delete</button>
                        {!address.isDefault && (
                          <button onClick={() => setDefaultAddress(address.id)} className="text-sm font-semibold text-brand-saffron ml-auto">Set as Default</button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
