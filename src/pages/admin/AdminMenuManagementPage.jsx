import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useMenu } from '../../context/MenuContext';
import { useToast } from '../../context/ToastContext';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Search, 
  Check, 
  X, 
  Sparkles, 
  Flame, 
  Star, 
  ToggleLeft, 
  ToggleRight,
  UtensilsCrossed,
  Image as ImageIcon
} from 'lucide-react';

const PRESET_IMAGES = [
  { label: 'Royal Kebabs', url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80' },
  { label: 'Shahi Biryani', url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80' },
  { label: 'Paneer Tikka', url: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80' },
  { label: 'Dal Makhani', url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80' },
  { label: 'Butter Chicken', url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80' },
  { label: 'Tandoori Breads', url: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80' },
  { label: 'Shahi Desserts', url: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80' },
  { label: 'Royal Beverage', url: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80' }
];

export const AdminMenuManagementPage = () => {
  const { menuItems, categories, addDish, updateDish, deleteDish, toggleAvailability } = useMenu();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDishId, setEditingDishId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'starters',
    price: 450,
    isVeg: true,
    spiceLevel: 'Medium',
    shortDescription: '',
    image: PRESET_IMAGES[0].url,
    isPopular: false,
    isChefSpecial: false,
    prepTimeMinutes: 25
  });

  const filteredDishes = useMemo(() => {
    return menuItems.filter(dish => {
      const matchSearch = !searchTerm || dish.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCat = selectedCategory === 'all' || dish.category === selectedCategory;
      return matchSearch && matchCat;
    });
  }, [menuItems, searchTerm, selectedCategory]);

  const handleOpenAdd = () => {
    setEditingDishId(null);
    setFormData({
      name: '',
      category: 'starters',
      price: 450,
      isVeg: true,
      spiceLevel: 'Medium',
      shortDescription: 'Slow-simmered Awadhi delicacy prepared with hand-pounded spices.',
      image: PRESET_IMAGES[0].url,
      isPopular: false,
      isChefSpecial: true,
      prepTimeMinutes: 25
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (dish) => {
    setEditingDishId(dish.id);
    setFormData({
      name: dish.name,
      category: dish.category || 'starters',
      price: dish.price,
      isVeg: !!dish.isVeg,
      spiceLevel: dish.spiceLevel || 'Medium',
      shortDescription: dish.shortDescription || '',
      image: dish.image || PRESET_IMAGES[0].url,
      isPopular: !!dish.isPopular,
      isChefSpecial: !!dish.isChefSpecial,
      prepTimeMinutes: dish.prepTimeMinutes || 25
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingDishId) {
      updateDish(editingDishId, formData);
      showToast(`Updated "${formData.name}" successfully!`, 'success');
    } else {
      addDish(formData);
      showToast(`Added "${formData.name}" to the live catalog!`, 'success');
    }
    setModalOpen(false);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to remove "${name}" from the royal catalog?`)) {
      deleteDish(id);
      showToast(`Removed "${name}" from catalog`, 'info');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900 tracking-tight">
              Culinary Menu Management
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Live dish catalogue: add new banquets, update pricing, toggle availability, and configure add-ons
            </p>
          </div>
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-soft-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Dish</span>
          </button>
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-soft-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search dishes by name..."
              className="w-full pl-10 pr-4 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-terracotta-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs font-medium text-charcoal-800 focus:outline-none"
            >
              <option value="all">All Categories ({menuItems.length})</option>
              {categories.filter(c => c.id !== 'all').map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDishes.map((dish) => {
            const isAvailable = dish.isAvailable !== false;
            return (
              <div
                key={dish.id}
                className={`bg-white rounded-3xl border border-ivory-300 shadow-soft-sm overflow-hidden flex flex-col justify-between transition-opacity ${
                  !isAvailable ? 'opacity-60 bg-ivory-50' : ''
                }`}
              >
                <div>
                  {/* Image & Badges */}
                  <div className="relative h-44 w-full overflow-hidden bg-charcoal-900">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        dish.isVeg ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                      }`}>
                        {dish.isVeg ? 'Veg' : 'Non-Veg'}
                      </span>
                      {dish.isPopular && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-saffron-500 text-charcoal-950 flex items-center gap-1">
                          <Star className="w-3 h-3 fill-current" /> Bestseller
                        </span>
                      )}
                      {dish.isChefSpecial && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-terracotta-500 text-white flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> Chef's Special
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 right-3 bg-charcoal-900/80 backdrop-blur-sm text-ivory-50 font-serif font-bold text-sm px-3 py-1 rounded-xl">
                      ₹{dish.price}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif font-bold text-base text-charcoal-900 leading-snug">
                        {dish.name}
                      </h3>
                    </div>
                    <p className="text-xs text-charcoal-600 line-clamp-2">
                      {dish.shortDescription || dish.description}
                    </p>
                    <div className="flex items-center gap-3 pt-2 text-[11px] text-charcoal-500">
                      <span>Category: <strong className="text-charcoal-800 capitalize">{dish.category}</strong></span>
                      <span>•</span>
                      <span>Spice: <strong className="text-charcoal-800">{dish.spiceLevel || 'Medium'}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="p-4 bg-ivory-50/70 border-t border-ivory-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        toggleAvailability(dish.id);
                        showToast(`"${dish.name}" is now ${isAvailable ? 'Unavailable (Sold Out)' : 'Available (In Stock)'}`, 'info');
                      }}
                      className="flex items-center gap-1 text-xs font-semibold text-charcoal-700 hover:text-terracotta-600"
                    >
                      {isAvailable ? (
                        <>
                          <ToggleRight className="w-6 h-6 text-emerald-600" />
                          <span className="text-emerald-700 font-bold">In Stock</span>
                        </>
                      ) : (
                        <>
                          <ToggleLeft className="w-6 h-6 text-charcoal-400" />
                          <span className="text-charcoal-500 font-medium">Sold Out</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleOpenEdit(dish)}
                      className="p-2 rounded-xl bg-white hover:bg-terracotta-50 hover:text-terracotta-600 text-charcoal-700 border border-ivory-300 transition-colors"
                      title="Edit Dish"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(dish.id, dish.name)}
                      className="p-2 rounded-xl bg-white hover:bg-rose-50 hover:text-rose-600 text-charcoal-700 border border-ivory-300 transition-colors"
                      title="Remove Dish"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add / Edit Dish Modal */}
        {modalOpen && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto border border-ivory-300 shadow-soft-2xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
                <h3 className="font-serif font-bold text-xl text-charcoal-900">
                  {editingDishId ? 'Edit Royal Dish' : 'Add New Royal Dish'}
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-full hover:bg-ivory-200 text-charcoal-400 hover:text-charcoal-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Dish Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Kakori Kebab Lazeez"
                    className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500 text-charcoal-900"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    >
                      <option value="starters">Starters & Kebabs</option>
                      <option value="mains">Main Course</option>
                      <option value="biryani">Biryani & Rice</option>
                      <option value="breads">Indian Breads</option>
                      <option value="chinese">Chinese</option>
                      <option value="desserts">Desserts</option>
                      <option value="beverages">Beverages</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Price (₹) *</label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                {/* Dietary & Flags */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  <label className="flex items-center gap-2 p-3 bg-ivory-50 border border-ivory-300 rounded-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isVeg}
                      onChange={(e) => setFormData({ ...formData, isVeg: e.target.checked })}
                      className="rounded text-terracotta-600 focus:ring-0"
                    />
                    <span className="font-medium text-charcoal-800">Vegetarian</span>
                  </label>

                  <label className="flex items-center gap-2 p-3 bg-ivory-50 border border-ivory-300 rounded-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isPopular}
                      onChange={(e) => setFormData({ ...formData, isPopular: e.target.checked })}
                      className="rounded text-terracotta-600 focus:ring-0"
                    />
                    <span className="font-medium text-charcoal-800">Bestseller</span>
                  </label>

                  <label className="flex items-center gap-2 p-3 bg-ivory-50 border border-ivory-300 rounded-xl cursor-pointer col-span-2">
                    <input
                      type="checkbox"
                      checked={formData.isChefSpecial}
                      onChange={(e) => setFormData({ ...formData, isChefSpecial: e.target.checked })}
                      className="rounded text-terracotta-600 focus:ring-0"
                    />
                    <span className="font-medium text-charcoal-800">Chef's Signature Curation</span>
                  </label>
                </div>

                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Culinary Description</label>
                  <textarea
                    rows={3}
                    value={formData.shortDescription}
                    onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                    placeholder="Short description of taste, ingredients, and cooking technique..."
                    className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                  />
                </div>

                {/* Preset Imagery Selection */}
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1.5">Select Food Photography</label>
                  <div className="grid grid-cols-4 gap-2">
                    {PRESET_IMAGES.map((img, i) => (
                      <div
                        key={i}
                        onClick={() => setFormData({ ...formData, image: img.url })}
                        className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all h-16 relative ${
                          formData.image === img.url ? 'border-terracotta-500 scale-95 shadow-md' : 'border-ivory-300 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
                        <span className="absolute bottom-0 inset-x-0 bg-charcoal-950/70 text-white text-[9px] text-center font-bold py-0.5">
                          {img.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-ivory-200">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-5 py-2.5 rounded-full bg-ivory-200 text-charcoal-700 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold uppercase tracking-wider"
                  >
                    {editingDishId ? 'Save Changes' : 'Publish Dish'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
