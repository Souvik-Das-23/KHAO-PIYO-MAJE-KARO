import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { RecentOrdersTable } from '../../components/admin/RecentOrdersTable';
import { useOrders } from '../../context/OrderContext';
import { useToast } from '../../context/ToastContext';
import { MENU_ITEMS, CATEGORIES } from '../../data/mockData';
import { 
  MOCK_INVENTORY, 
  MOCK_RESERVATIONS, 
  HISTORICAL_ORDERS 
} from '../../data/adminMockData';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  AlertTriangle, 
  Calendar, 
  Tag, 
  Users, 
  Settings, 
  UtensilsCrossed, 
  Boxes,
  ShieldCheck,
  Search
} from 'lucide-react';

/* 1. Admin Orders View */
export const AdminOrdersView = () => {
  const { orders: liveOrders, advanceOrderStatus } = useOrders();
  const { showToast } = useToast();
  const allOrders = [...liveOrders, ...HISTORICAL_ORDERS];

  return (
    <AdminLayout>
      <RecentOrdersTable 
        orders={allOrders} 
        onUpdateStatus={(id, st) => {
          advanceOrderStatus(id);
          showToast(`Order #${id} marked as ${st}`, 'success');
        }} 
      />
    </AdminLayout>
  );
};

/* 2. Admin Menu Management View */
export const AdminMenuView = () => {
  const { showToast } = useToast();
  const [items, setItems] = useState(MENU_ITEMS);
  const [isAdding, setIsAdding] = useState(false);
  const [newDish, setNewDish] = useState({
    name: '',
    category: 'starters',
    price: 450,
    isVeg: true,
    spiceLevel: 'Medium',
    shortDescription: 'Delicate Awadhi slow-cooked preparation with artisanal herbs.'
  });

  const handleAddDish = (e) => {
    e.preventDefault();
    if (!newDish.name.trim()) return;
    const item = {
      ...newDish,
      id: `item-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 1,
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      isPopular: false,
      isChefSpecial: true,
      tags: ["Chef Special"]
    };
    setItems([item, ...items]);
    setIsAdding(false);
    setNewDish({ name: '', category: 'starters', price: 450, isVeg: true, spiceLevel: 'Medium', shortDescription: '' });
    showToast(`Added ${item.name} to the Royal Menu!`, 'success');
  };

  const handleDeleteDish = (id) => {
    setItems(items.filter(i => i.id !== id));
    showToast('Dish removed from active catalog.', 'info');
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div>
            <h2 className="font-serif font-bold text-2xl text-charcoal-900">
              Royal Menu & Culinary Catalog
            </h2>
            <p className="text-xs text-charcoal-500">
              Manage dishes, customize prices, toggle availability, and introduce new seasonal banquets
            </p>
          </div>
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-soft-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Royal Dish</span>
          </button>
        </div>

        {/* Add dish form modal */}
        {isAdding && (
          <form onSubmit={handleAddDish} className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-md space-y-4">
            <h3 className="font-serif font-bold text-base text-charcoal-900">Introduce New Palace Dish</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="font-semibold block mb-1">Dish Name *</label>
                <input
                  type="text"
                  required
                  value={newDish.name}
                  onChange={(e) => setNewDish({ ...newDish, name: e.target.value })}
                  placeholder="e.g. Kakori Kebab Lazeez"
                  className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Category</label>
                <select
                  value={newDish.category}
                  onChange={(e) => setNewDish({ ...newDish, category: e.target.value })}
                  className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl"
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
                <label className="font-semibold block mb-1">Price (₹) *</label>
                <input
                  type="number"
                  required
                  value={newDish.price}
                  onChange={(e) => setNewDish({ ...newDish, price: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl"
                />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                className="px-6 py-2 rounded-full bg-terracotta-500 text-white text-xs font-bold uppercase tracking-wider"
              >
                Save to Catalog
              </button>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-5 py-2 rounded-full bg-ivory-200 text-charcoal-700 text-xs font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Menu items grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((dish) => (
            <div
              key={dish.id}
              className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-soft-sm flex flex-col justify-between space-y-3"
            >
              <div className="flex gap-3">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${dish.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
                    <h4 className="font-serif font-bold text-sm text-charcoal-900 truncate">
                      {dish.name}
                    </h4>
                  </div>
                  <span className="text-[10px] uppercase font-semibold text-charcoal-400 block mt-0.5">
                    {dish.category}
                  </span>
                  <span className="font-serif font-bold text-sm text-terracotta-600 block mt-1">
                    ₹{dish.price}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-ivory-100 flex items-center justify-between text-xs">
                <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300">
                  Active
                </span>
                <button
                  onClick={() => handleDeleteDish(dish.id)}
                  className="text-charcoal-400 hover:text-red-600 p-1 transition-colors"
                  title="Remove dish"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

/* 3. Admin Categories View */
export const AdminCategoriesView = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <h2 className="font-serif font-bold text-2xl text-charcoal-900">Dining Sections & Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
            <div key={cat.id} className="bg-white rounded-2xl p-5 border border-ivory-300 shadow-soft-sm space-y-2">
              <span className="text-xs uppercase font-bold text-saffron-600">Active Section</span>
              <h3 className="font-serif font-bold text-lg text-charcoal-900">{cat.name}</h3>
              <span className="text-xs text-charcoal-400 block">Status: Fully Operational</span>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

/* 4. Admin Inventory View */
export const AdminInventoryView = () => {
  const { showToast } = useToast();
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-ivory-300">
          <div>
            <h2 className="font-serif font-bold text-2xl text-charcoal-900">Haveli Pantry & Raw Botanicals</h2>
            <p className="text-xs text-charcoal-500">Track Vedic Bilona ghee, saffron grains, and hand-ground spice reserves</p>
          </div>
          <button
            onClick={() => showToast('Dispatched automated purchase order to Malabar & Kashmir suppliers.', 'success')}
            className="px-5 py-2.5 rounded-full bg-charcoal-900 text-saffron-300 text-xs font-bold uppercase tracking-wider"
          >
            Auto-Reorder Critical
          </button>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-ivory-200 text-charcoal-400 uppercase text-[10px] tracking-wider">
                <th className="p-3">Botanical / Ingredient</th>
                <th className="p-3">Category</th>
                <th className="p-3">Stock Level</th>
                <th className="p-3">Reorder Point</th>
                <th className="p-3">Inventory Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-100 font-medium">
              {MOCK_INVENTORY.map(inv => (
                <tr key={inv.id}>
                  <td className="p-3 font-serif font-bold text-sm text-charcoal-900">{inv.name}</td>
                  <td className="p-3 text-charcoal-500">{inv.category}</td>
                  <td className="p-3 font-bold text-charcoal-800">{inv.stock}</td>
                  <td className="p-3 text-charcoal-400">{inv.reorderLevel}</td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                      inv.status === 'Low Stock' ? 'bg-red-50 text-red-700 border-red-300' : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

/* 5. Admin Reservations View */
export const AdminReservationsView = () => {
  const { showToast } = useToast();
  return (
    <AdminLayout>
      <div className="space-y-6">
        <h2 className="font-serif font-bold text-2xl text-charcoal-900">VIP Table & Courtyard Reservations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_RESERVATIONS.map(res => (
            <div key={res.id} className="bg-white rounded-2xl p-5 border border-ivory-300 shadow-soft-sm space-y-3">
              <div className="flex items-center justify-between">
                <strong className="font-serif font-bold text-base text-charcoal-900">{res.guest}</strong>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-saffron-100 text-saffron-900 border border-saffron-300">
                  {res.status}
                </span>
              </div>
              <div className="text-xs text-charcoal-600 space-y-1">
                <p>Area: <strong>{res.area}</strong> • {res.guests} Royal Guests</p>
                <p>Slot: <strong>{res.slot}</strong></p>
                <p>Phone: {res.phone}</p>
              </div>
              <div className="pt-2 border-t border-ivory-100 flex gap-2">
                <button
                  onClick={() => showToast(`Table assigned for ${res.guest}!`, 'success')}
                  className="px-3 py-1.5 rounded-xl bg-charcoal-900 text-white text-[11px] font-bold"
                >
                  Confirm Table
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

/* 6. Admin Customers View */
export const AdminCustomersView = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <h2 className="font-serif font-bold text-2xl text-charcoal-900">Distinguished Royal Patrons</h2>
        <div className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm">
          <div className="divide-y divide-ivory-100 text-xs">
            {HISTORICAL_ORDERS.slice(0, 5).map((ord, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between">
                <div>
                  <strong className="font-serif font-bold text-sm text-charcoal-900 block">{ord.customer?.name}</strong>
                  <span className="text-charcoal-400">{ord.customer?.email} • {ord.customer?.phone}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-charcoal-900 block">Total Spend: ₹{ord.pricing?.grandTotal}</span>
                  <span className="text-[10px] text-emerald-700 font-semibold">Tier: Royal Gold Patron</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

/* 7. Admin Offers & Coupons View */
export const AdminOffersView = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <h2 className="font-serif font-bold text-2xl text-charcoal-900">Coupons & Shahi Promotional Codes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-5 rounded-2xl bg-white border border-ivory-300 shadow-soft-sm space-y-2">
            <span className="text-xs font-bold text-terracotta-600 block">SHAHI20</span>
            <p className="font-medium text-charcoal-800">20% off on royal banquets (Max ₹400)</p>
            <span className="text-[10px] text-emerald-700 font-bold uppercase">Active Status</span>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-ivory-300 shadow-soft-sm space-y-2">
            <span className="text-xs font-bold text-terracotta-600 block">FIRST100</span>
            <p className="font-medium text-charcoal-800">Flat ₹100 off on introductory feasts</p>
            <span className="text-[10px] text-emerald-700 font-bold uppercase">Active Status</span>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-ivory-300 shadow-soft-sm space-y-2">
            <span className="text-xs font-bold text-terracotta-600 block">ROYALFEST</span>
            <p className="font-medium text-charcoal-800">Flat ₹250 off on grand celebrations</p>
            <span className="text-[10px] text-emerald-700 font-bold uppercase">Active Status</span>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

/* 8. Admin Settings View */
export const AdminSettingsView = () => {
  const { showToast } = useToast();
  return (
    <AdminLayout>
      <div className="max-w-2xl bg-white rounded-3xl p-8 border border-ivory-300 shadow-soft-sm space-y-5 text-xs">
        <h2 className="font-serif font-bold text-2xl text-charcoal-900">Console & Dining Parameters</h2>
        <div className="space-y-4">
          <div>
            <label className="font-bold block mb-1">Haveli Concierge Name</label>
            <input type="text" defaultValue="Khao Piyo Maje Karo Haveli Dining Room" className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-bold block mb-1">GST Tax Rate (%)</label>
              <input type="text" defaultValue="5" className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl" />
            </div>
            <div>
              <label className="font-bold block mb-1">Packaging & Fragrance Fee (%)</label>
              <input type="text" defaultValue="4" className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl" />
            </div>
          </div>
          <button
            onClick={() => showToast('Configuration saved successfully.', 'success')}
            className="px-6 py-2.5 rounded-full bg-charcoal-900 text-white font-bold uppercase tracking-wider"
          >
            Save Console Settings
          </button>
        </div>
      </div>
    </AdminLayout>
  );
};
