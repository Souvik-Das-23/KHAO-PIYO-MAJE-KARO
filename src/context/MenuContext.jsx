import React, { createContext, useContext, useState, useEffect } from 'react';
import { MENU_ITEMS as INITIAL_MENU, CATEGORIES as INITIAL_CATEGORIES } from '../data/mockData';

const MenuContext = createContext(null);

export const MenuProvider = ({ children }) => {
  const [menuItems, setMenuItems] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_menu_items');
      return saved ? JSON.parse(saved) : INITIAL_MENU;
    } catch (e) {
      return INITIAL_MENU;
    }
  });

  const [categories, setCategories] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_categories');
      return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
    } catch (e) {
      return INITIAL_CATEGORIES;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_menu_items', JSON.stringify(menuItems));
    } catch (e) {
      console.error(e);
    }
  }, [menuItems]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_categories', JSON.stringify(categories));
    } catch (e) {
      console.error(e);
    }
  }, [categories]);

  // Add a new dish
  const addDish = (dishData) => {
    const newDish = {
      id: `item-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 1,
      image: dishData.image || "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      isPopular: !!dishData.isPopular,
      isChefSpecial: !!dishData.isChefSpecial,
      isAvailable: dishData.isAvailable !== false,
      tags: dishData.tags || (dishData.isChefSpecial ? ["Chef's Special"] : ["Royal Specialty"]),
      portionOptions: dishData.portionOptions || [
        { id: 'standard', name: 'Standard Banquet Portion (Serves 1-2)', priceModifier: 0 }
      ],
      customizationOptions: dishData.customizationOptions || [
        { id: 'spice-mild', name: 'Mild Shahi Spicing' },
        { id: 'spice-trad', name: 'Traditional Awadhi Balance' },
        { id: 'spice-spicy', name: 'Zesty Rajputana Fire' }
      ],
      addons: dishData.addons || [
        { id: 'addon-ghee', name: 'Extra Fragrant A2 Desi Ghee Drizzle', price: 65 },
        { id: 'addon-roti', name: 'Crisp Tandoori Roti (2 pcs)', price: 70 }
      ],
      ingredients: dishData.ingredients || ['Artisanal spices', 'Pure A2 Cow Ghee', 'Fresh Himalayan Herbs'],
      prepTimeMinutes: dishData.prepTimeMinutes || 25,
      ...dishData
    };

    setMenuItems(prev => [newDish, ...prev]);
    return newDish;
  };

  // Edit existing dish
  const updateDish = (id, updatedFields) => {
    setMenuItems(prev =>
      prev.map(dish => (dish.id === id ? { ...dish, ...updatedFields } : dish))
    );
  };

  // Delete dish
  const deleteDish = (id) => {
    setMenuItems(prev => prev.filter(dish => dish.id !== id));
  };

  // Toggle dish availability (In Stock / Sold Out)
  const toggleAvailability = (id) => {
    setMenuItems(prev =>
      prev.map(dish => {
        if (dish.id === id) {
          const current = dish.isAvailable !== false;
          return { ...dish, isAvailable: !current };
        }
        return dish;
      })
    );
  };

  // Add Category
  const addCategory = (categoryData) => {
    const newCategory = {
      id: categoryData.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      ...categoryData
    };
    setCategories(prev => [...prev, newCategory]);
    return newCategory;
  };

  const deleteCategory = (categoryId) => {
    if (categoryId === 'all') return;
    setCategories(prev => prev.filter(c => c.id !== categoryId));
  };

  return (
    <MenuContext.Provider
      value={{
        menuItems,
        categories,
        addDish,
        updateDish,
        deleteDish,
        toggleAvailability,
        addCategory,
        deleteCategory
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
};
