import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  User, 
  ShoppingBag, 
  MapPin, 
  Heart, 
  Settings, 
  LogOut, 
  Sparkles, 
  Check, 
  Phone, 
  Mail, 
  Edit3, 
  Plus, 
  Trash2, 
  Clock, 
  Truck, 
  ArrowRight,
  Flame,
  Award,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { MENU_ITEMS } from '../../data/mockData';

import { CustomerRewardsTab } from './CustomerRewardsTab';
import { CustomerReviewsTab } from './CustomerReviewsTab';

export const CustomerProfilePage = ({ initialTab = 'orders' }) => {
  const navigate = useNavigate();
  const { currentUser, logout, updateProfile, favorites, toggleFavorite } = useAuth();
  const { orders, addresses, addAddress } = useOrders();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  // Active tab: 'orders' | 'rewards' | 'reviews' | 'profile' | 'addresses' | 'favorites' | 'settings'
  const [activeTab, setActiveTab] = useState(initialTab);

  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Edit profile modal/form state
  const [isEditing, setIsEditing] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    dietaryPreference: currentUser?.dietaryPreference || 'all'
  });

  // New address state
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: 'Home',
    street: '',
    landmark: '',
    city: 'New Delhi',
    pincode: ''
  });

  // Password change simulation
  const [passwordForm, setPasswordForm] = useState({ current: '', newPass: '', confirm: '' });

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    updateProfile(profileForm);
    setIsEditing(false);
    showToast('Your Royal Profile has been updated successfully!', 'success');
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (!newAddr.street || !newAddr.pincode) {
      showToast('Please provide street and postal code.', 'error');
      return;
    }
    addAddress(newAddr);
    setIsAddingAddress(false);
    setNewAddr({ label: 'Home', street: '', landmark: '', city: 'New Delhi', pincode: '' });
    showToast('New delivery address added to your royal rolodex!', 'success');
  };

  const handleLogout = () => {
    logout();
    showToast('You have signed out from the Royal Dastarkhwan.', 'info');
    navigate('/login');
  };

  // Get favorite dishes full objects
  const favoriteDishes = MENU_ITEMS.filter(item => favorites.includes(item.id));

  return (
    <main className="bg-ivory-100 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-md mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-terracotta-500 to-terracotta-600 text-ivory-50 font-serif font-bold text-2xl sm:text-3xl flex items-center justify-center shadow-md shrink-0">
              {currentUser?.name ? currentUser.name.charAt(0) : 'R'}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900">
                  {currentUser?.name || 'Maharaja Guest'}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-saffron-100 text-saffron-900 border border-saffron-300 text-[10px] font-bold uppercase tracking-wider">
                  Patron of Honor
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-charcoal-500">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-terracotta-500" />
                  {currentUser?.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-terracotta-500" />
                  {currentUser?.phone}
                </span>
              </div>
            </div>
          </div>

          {/* Loyalty & Quick stats */}
          <div className="flex items-center gap-4 bg-ivory-50 p-4 rounded-2xl border border-ivory-200 shrink-0">
            <div className="text-right">
              <span className="text-[10px] text-charcoal-400 uppercase font-semibold block">Shahi Loyalty Points</span>
              <span className="font-serif font-bold text-2xl text-saffron-600">
                {currentUser?.loyaltyPoints || 520} pts
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-saffron-100 flex items-center justify-center text-saffron-600">
              <Award className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Navigation Sidebar */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-4 border border-ivory-300 shadow-soft-sm space-y-1.5">
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-semibold tracking-wider transition-colors ${
                activeTab === 'orders'
                  ? 'bg-charcoal-900 text-ivory-50 shadow-sm'
                  : 'text-charcoal-700 hover:bg-ivory-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-saffron-400" />
                <span>Banquet Orders</span>
              </div>
              <span className="text-[10px] font-bold opacity-80">{orders.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('rewards')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-semibold tracking-wider transition-colors ${
                activeTab === 'rewards'
                  ? 'bg-charcoal-900 text-ivory-50 shadow-sm'
                  : 'text-charcoal-700 hover:bg-ivory-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Award className="w-4 h-4 text-saffron-400" />
                <span>Shahi Rewards & Tiers</span>
              </div>
              <span className="text-[10px] font-bold opacity-80">VIP</span>
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-semibold tracking-wider transition-colors ${
                activeTab === 'reviews'
                  ? 'bg-charcoal-900 text-ivory-50 shadow-sm'
                  : 'text-charcoal-700 hover:bg-ivory-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-saffron-400" />
                <span>My Reviews & Feedback</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold tracking-wider transition-colors ${
                activeTab === 'profile'
                  ? 'bg-charcoal-900 text-ivory-50 shadow-sm'
                  : 'text-charcoal-700 hover:bg-ivory-100'
              }`}
            >
              <User className="w-4 h-4 text-terracotta-400" />
              <span>Personal Details</span>
            </button>

            <button
              onClick={() => setActiveTab('addresses')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-semibold tracking-wider transition-colors ${
                activeTab === 'addresses'
                  ? 'bg-charcoal-900 text-ivory-50 shadow-sm'
                  : 'text-charcoal-700 hover:bg-ivory-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-terracotta-400" />
                <span>Saved Addresses</span>
              </div>
              <span className="text-[10px] font-bold opacity-80">{addresses.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('favorites')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-semibold tracking-wider transition-colors ${
                activeTab === 'favorites'
                  ? 'bg-charcoal-900 text-ivory-50 shadow-sm'
                  : 'text-charcoal-700 hover:bg-ivory-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Heart className="w-4 h-4 text-red-500" />
                <span>Favorite Delicacies</span>
              </div>
              <span className="text-[10px] font-bold opacity-80">{favoriteDishes.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold tracking-wider transition-colors ${
                activeTab === 'settings'
                  ? 'bg-charcoal-900 text-ivory-50 shadow-sm'
                  : 'text-charcoal-700 hover:bg-ivory-100'
              }`}
            >
              <Settings className="w-4 h-4 text-charcoal-400" />
              <span>Preferences & Safety</span>
            </button>

            <div className="pt-3 border-t border-ivory-200 mt-2">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out of Haveli</span>
              </button>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* TAB: REWARDS */}
            {activeTab === 'rewards' && <CustomerRewardsTab />}

            {/* TAB: REVIEWS */}
            {activeTab === 'reviews' && <CustomerReviewsTab />}

            {/* TAB 1: ORDERS */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-bold text-xl text-charcoal-900">
                    Your Banquet History ({orders.length})
                  </h3>
                  <Link
                    to="/menu"
                    className="text-xs font-semibold text-terracotta-600 hover:underline flex items-center gap-1"
                  >
                    <span>Order New Feast</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {orders.length === 0 ? (
                  <div className="bg-white rounded-3xl p-12 text-center border border-ivory-300 space-y-4">
                    <ShoppingBag className="w-12 h-12 text-charcoal-400 mx-auto" />
                    <h4 className="font-serif font-bold text-lg text-charcoal-900">No Past Banquets Yet</h4>
                    <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
                      Explore our slow-cooked royal Awadhi curries, dum pukht biryanis, and artisanal breads.
                    </p>
                    <Link
                      to="/menu"
                      className="inline-block px-6 py-2.5 rounded-full bg-terracotta-500 text-white text-xs font-bold uppercase tracking-wider"
                    >
                      Browse Royal Menu
                    </Link>
                  </div>
                ) : (
                  orders.map((ord) => (
                    <div
                      key={ord.orderId}
                      className="bg-white rounded-2xl p-5 border border-ivory-300 shadow-soft-sm hover:shadow-soft-md transition-shadow space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-ivory-200 gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-sm text-charcoal-900">
                              #{ord.orderId}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-saffron-100 text-saffron-900 border border-saffron-300">
                              {ord.status}
                            </span>
                          </div>
                          <span className="text-[11px] text-charcoal-400 mt-0.5 block">
                            Placed on: {new Date(ord.createdAt).toLocaleDateString()} at {new Date(ord.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <Link
                            to={`/track-order/${ord.orderId}`}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-charcoal-900 hover:bg-charcoal-800 text-ivory-50 text-xs font-semibold uppercase tracking-wider transition-colors"
                          >
                            <Truck className="w-3.5 h-3.5 text-saffron-400" />
                            <span>Track Carriage</span>
                          </Link>
                        </div>
                      </div>

                      {/* Items row */}
                      <div className="space-y-2">
                        {ord.items?.map((dish, i) => (
                          <div key={i} className="flex items-center justify-between text-xs text-charcoal-700">
                            <span>
                              <strong>{dish.quantity}x</strong> {dish.name} {dish.portion ? `(${dish.portion.name.split('(')[0]})` : ''}
                            </span>
                            <span className="font-semibold text-charcoal-900">₹{dish.price * dish.quantity}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-ivory-200 flex items-center justify-between text-xs">
                        <span className="text-charcoal-500">
                          Payment: <strong>{ord.paymentMethod}</strong>
                        </span>
                        <span className="font-serif font-bold text-base text-terracotta-600">
                          Total: ₹{ord.pricing?.grandTotal}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 2: PROFILE DETAILS */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-sm space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-ivory-200">
                  <h3 className="font-serif font-bold text-xl text-charcoal-900">
                    Guest Information
                  </h3>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta-600 hover:underline"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{isEditing ? 'Cancel Edit' : 'Edit Information'}</span>
                  </button>
                </div>

                {isEditing ? (
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-charcoal-700">Full Name</label>
                      <input
                        type="text"
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                        className="w-full px-4 py-2.5 text-xs bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-charcoal-700">Phone</label>
                        <input
                          type="text"
                          value={profileForm.phone}
                          onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                          className="w-full px-4 py-2.5 text-xs bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-charcoal-700">Email</label>
                        <input
                          type="email"
                          value={profileForm.email}
                          onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                          className="w-full px-4 py-2.5 text-xs bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-soft-sm"
                    >
                      Save Changes
                    </button>
                  </form>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                    <div>
                      <span className="text-charcoal-400 uppercase font-semibold text-[10px] block">Full Name</span>
                      <strong className="text-sm font-serif text-charcoal-900 block mt-0.5">{currentUser?.name}</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-400 uppercase font-semibold text-[10px] block">Email Address</span>
                      <strong className="text-sm text-charcoal-900 block mt-0.5">{currentUser?.email}</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-400 uppercase font-semibold text-[10px] block">Mobile Number</span>
                      <strong className="text-sm text-charcoal-900 block mt-0.5">{currentUser?.phone}</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-400 uppercase font-semibold text-[10px] block">Patron Tier</span>
                      <span className="text-sm font-semibold text-saffron-600 block mt-0.5">Royal Gold Member</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: ADDRESSES */}
            {activeTab === 'addresses' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-bold text-xl text-charcoal-900">
                    Saved Delivery Haveli Locations
                  </h3>
                  <button
                    onClick={() => setIsAddingAddress(!isAddingAddress)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-soft-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add New Address</span>
                  </button>
                </div>

                {isAddingAddress && (
                  <form onSubmit={handleSaveAddress} className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-md space-y-4">
                    <h4 className="font-serif font-bold text-base text-charcoal-900">Add New Destination</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-charcoal-700">Label (Home/Office)</label>
                        <input
                          type="text"
                          value={newAddr.label}
                          onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                          className="w-full px-4 py-2 text-xs bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-charcoal-700">Pincode *</label>
                        <input
                          type="text"
                          maxLength={6}
                          value={newAddr.pincode}
                          onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                          className="w-full px-4 py-2 text-xs bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2 space-y-1">
                        <label className="text-xs font-semibold text-charcoal-700">House, Mansion, Street *</label>
                        <input
                          type="text"
                          value={newAddr.street}
                          onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
                          className="w-full px-4 py-2 text-xs bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2 space-y-1">
                        <label className="text-xs font-semibold text-charcoal-700">Landmark</label>
                        <input
                          type="text"
                          value={newAddr.landmark}
                          onChange={(e) => setNewAddr({ ...newAddr, landmark: e.target.value })}
                          className="w-full px-4 py-2 text-xs bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-full bg-terracotta-500 text-white text-xs font-bold uppercase tracking-wider"
                      >
                        Save Address
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsAddingAddress(false)}
                        className="px-6 py-2.5 rounded-full bg-ivory-200 text-charcoal-700 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map(addr => (
                    <div
                      key={addr.id}
                      className="bg-white rounded-2xl p-5 border border-ivory-300 shadow-soft-sm space-y-2 relative"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-serif font-bold text-sm text-charcoal-900 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-terracotta-500" />
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300">
                            Primary
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-charcoal-600 leading-snug">
                        {addr.street}, {addr.landmark}
                      </p>
                      <span className="text-[11px] text-charcoal-400 block">
                        {addr.city} • PIN: {addr.pincode}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: FAVORITE DISHES */}
            {activeTab === 'favorites' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-bold text-xl text-charcoal-900">
                    Your Saved Delicacies ({favoriteDishes.length})
                  </h3>
                </div>

                {favoriteDishes.length === 0 ? (
                  <div className="bg-white rounded-3xl p-12 text-center border border-ivory-300 space-y-4">
                    <Heart className="w-12 h-12 text-charcoal-300 mx-auto" />
                    <h4 className="font-serif font-bold text-lg text-charcoal-900">No Favorites Saved</h4>
                    <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
                      Click the heart icon on any kebab, curry, or biryani to save it for quick reordering.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {favoriteDishes.map(dish => (
                      <div
                        key={dish.id}
                        className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-soft-sm flex gap-3 justify-between items-center"
                      >
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-16 h-16 object-cover rounded-xl shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif font-bold text-sm text-charcoal-900 truncate">
                            {dish.name}
                          </h4>
                          <span className="text-xs text-terracotta-600 font-semibold block mt-0.5">
                            ₹{dish.price}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              addToCart(dish, 1);
                              showToast(`Added ${dish.name} to your platter!`);
                            }}
                            className="p-2 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white shadow-soft-sm"
                            title="Add to Dastarkhwan"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => toggleFavorite(dish.id)}
                            className="p-2 text-red-500 hover:text-red-700"
                            title="Remove from favorites"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 5: PREFERENCES & SETTINGS */}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-sm space-y-6">
                <h3 className="font-serif font-bold text-xl text-charcoal-900 pb-3 border-b border-ivory-200">
                  Palace Dining Preferences & Security
                </h3>

                <div className="space-y-4 text-xs">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-ivory-50 border border-ivory-200">
                    <div>
                      <strong className="block text-sm text-charcoal-900 font-serif">Default Vegetarian Filter</strong>
                      <span className="text-charcoal-500">Only highlight Pure Veg offerings across the menu</span>
                    </div>
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded text-terracotta-500"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl bg-ivory-50 border border-ivory-200">
                    <div>
                      <strong className="block text-sm text-charcoal-900 font-serif">Simulated Order Notifications</strong>
                      <span className="text-charcoal-500">Receive live dispatch updates via SMS & email</span>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 rounded text-terracotta-500"
                    />
                  </div>

                  {/* Password change simulation */}
                  <div className="pt-4 border-t border-ivory-200 space-y-3">
                    <h4 className="font-serif font-bold text-sm text-charcoal-900">Update Royal Passcode</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="password"
                        placeholder="Current Passcode"
                        className="px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs"
                      />
                      <input
                        type="password"
                        placeholder="New Passcode"
                        className="px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => showToast('Passcode updated successfully (simulated).', 'success')}
                        className="py-2 px-4 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 text-white text-xs font-bold uppercase tracking-wider"
                      >
                        Update
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </main>
  );
};
