import React, { createContext, useContext, useState, useEffect } from 'react';

const InventoryContext = createContext(null);

export const INITIAL_INGREDIENTS = [
  { id: 'ing-1', name: 'Pure Kashmiri Mongra Saffron', category: 'Spices & Aromatics', currentStock: 450, unit: 'g', minStock: 200, unitPrice: 280, supplierId: 'sup-1', lastRestocked: '2026-03-20' },
  { id: 'ing-2', name: 'Gir Cow Cultured A2 Bilona Ghee', category: 'Dairy & Fats', currentStock: 35, unit: 'kg', minStock: 15, unitPrice: 1450, supplierId: 'sup-2', lastRestocked: '2026-03-22' },
  { id: 'ing-3', name: 'Aged Awadhi Daawat Basmati Rice', category: 'Grains & Flours', currentStock: 120, unit: 'kg', minStock: 50, unitPrice: 160, supplierId: 'sup-5', lastRestocked: '2026-03-18' },
  { id: 'ing-4', name: 'Fresh Prime Lamb Cuts & Nalli', category: 'Meats & Poultry', currentStock: 28, unit: 'kg', minStock: 12, unitPrice: 720, supplierId: 'sup-4', lastRestocked: '2026-03-24' },
  { id: 'ing-5', name: 'Tender Farm Chicken Cuts', category: 'Meats & Poultry', currentStock: 40, unit: 'kg', minStock: 20, unitPrice: 260, supplierId: 'sup-4', lastRestocked: '2026-03-25' },
  { id: 'ing-6', name: 'Fresh Organic Malai Paneer', category: 'Dairy & Fats', currentStock: 14, unit: 'kg', minStock: 10, unitPrice: 380, supplierId: 'sup-2', lastRestocked: '2026-03-24' },
  { id: 'ing-7', name: 'Organic Whole Urad Dal (Black Lentils)', category: 'Grains & Pulses', currentStock: 45, unit: 'kg', minStock: 20, unitPrice: 190, supplierId: 'sup-5', lastRestocked: '2026-03-15' },
  { id: 'ing-8', name: 'Fresh Dairy Malai & Heavy Cream', category: 'Dairy & Fats', currentStock: 8, unit: 'L', minStock: 10, unitPrice: 210, supplierId: 'sup-2', lastRestocked: '2026-03-23' }, // Low stock!
  { id: 'ing-9', name: 'Malabar Green Cardamom Pods', category: 'Spices & Aromatics', currentStock: 2200, unit: 'g', minStock: 1000, unitPrice: 4.5, supplierId: 'sup-3', lastRestocked: '2026-03-10' },
  { id: 'ing-10', name: 'Stone Ground Fine Shahi Maida', category: 'Grains & Flours', currentStock: 85, unit: 'kg', minStock: 40, unitPrice: 55, supplierId: 'sup-5', lastRestocked: '2026-03-21' },
  { id: 'ing-11', name: 'Edible 24K Chandi & Sona Vark', category: 'Garnish & Decor', currentStock: 45, unit: 'sheets', minStock: 50, unitPrice: 85, supplierId: 'sup-1', lastRestocked: '2026-03-05' }, // Low stock!
  { id: 'ing-12', name: 'Clay Matka & Handi Pots (Single Serve)', category: 'Packaging & Serveware', currentStock: 95, unit: 'pcs', minStock: 50, unitPrice: 24, supplierId: 'sup-6', lastRestocked: '2026-03-19' }
];

// Recipe mapping for automated ingredient deduction per dish
export const RECIPE_INGREDIENT_MAP = {
  'item-1': [ // Galouti Kebab
    { ingredientId: 'ing-4', quantity: 0.25 }, // 250g lamb
    { ingredientId: 'ing-2', quantity: 0.05 }, // 50g ghee
    { ingredientId: 'ing-9', quantity: 5 }     // 5g cardamom
  ],
  'item-2': [ // Paneer Angara Tikka
    { ingredientId: 'ing-6', quantity: 0.25 }, // 250g paneer
    { ingredientId: 'ing-2', quantity: 0.03 }  // 30g ghee
  ],
  'item-6': [ // Nalli Gosht Nihari
    { ingredientId: 'ing-4', quantity: 0.40 }, // 400g lamb & bone
    { ingredientId: 'ing-2', quantity: 0.06 }, // 60g ghee
    { ingredientId: 'ing-1', quantity: 0.5 },  // 0.5g saffron
    { ingredientId: 'ing-12', quantity: 1 }    // 1 clay pot
  ],
  'item-7': [ // Dal Makhani Kohinoor
    { ingredientId: 'ing-7', quantity: 0.20 }, // 200g lentils
    { ingredientId: 'ing-2', quantity: 0.05 }, // 50g ghee
    { ingredientId: 'ing-8', quantity: 0.08 }, // 80ml cream
    { ingredientId: 'ing-12', quantity: 1 }
  ],
  'item-8': [ // Shahi Butter Chicken
    { ingredientId: 'ing-5', quantity: 0.35 }, // 350g chicken
    { ingredientId: 'ing-2', quantity: 0.04 }, // 40g ghee
    { ingredientId: 'ing-8', quantity: 0.06 }  // 60ml cream
  ],
  'item-11': [ // Awadhi Murgh Biryani
    { ingredientId: 'ing-3', quantity: 0.30 }, // 300g rice
    { ingredientId: 'ing-5', quantity: 0.30 }, // 300g chicken
    { ingredientId: 'ing-1', quantity: 0.8 },  // 0.8g saffron
    { ingredientId: 'ing-2', quantity: 0.05 }, // 50g ghee
    { ingredientId: 'ing-12', quantity: 1 }
  ],
  'item-12': [ // Gosht Dum Biryani
    { ingredientId: 'ing-3', quantity: 0.30 },
    { ingredientId: 'ing-4', quantity: 0.35 },
    { ingredientId: 'ing-1', quantity: 0.8 },
    { ingredientId: 'ing-2', quantity: 0.06 },
    { ingredientId: 'ing-12', quantity: 1 }
  ],
  'item-14': [ // Garlic Kulcha
    { ingredientId: 'ing-10', quantity: 0.15 },
    { ingredientId: 'ing-2', quantity: 0.02 }
  ],
  'item-15': [ // Shahi Sheermaal
    { ingredientId: 'ing-10', quantity: 0.15 },
    { ingredientId: 'ing-1', quantity: 0.2 },
    { ingredientId: 'ing-2', quantity: 0.03 }
  ],
  'item-20': [ // Kesari Shahi Tukda
    { ingredientId: 'ing-8', quantity: 0.15 },
    { ingredientId: 'ing-1', quantity: 0.3 },
    { ingredientId: 'ing-11', quantity: 1 },
    { ingredientId: 'ing-2', quantity: 0.03 }
  ]
};

export const InventoryProvider = ({ children }) => {
  const [ingredients, setIngredients] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_inventory_stock');
      return saved ? JSON.parse(saved) : INITIAL_INGREDIENTS;
    } catch (e) {
      return INITIAL_INGREDIENTS;
    }
  });

  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_inventory_history');
      return saved ? JSON.parse(saved) : [
        { id: 'tx-1', date: new Date(Date.now() - 3600000 * 5).toISOString(), ingredientName: 'Tender Farm Chicken Cuts', type: 'DEDUCTION', quantity: 3.5, unit: 'kg', reason: 'Order Batch Auto-Preparation', orderId: 'KPMK-2026-8941' },
        { id: 'tx-2', date: new Date(Date.now() - 3600000 * 24).toISOString(), ingredientName: 'Gir Cow Cultured A2 Bilona Ghee', type: 'PURCHASE', quantity: 10, unit: 'kg', reason: 'Restock via Vedic Dairy Farms PO-1029', orderId: null },
        { id: 'tx-3', date: new Date(Date.now() - 3600000 * 48).toISOString(), ingredientName: 'Pure Kashmiri Mongra Saffron', type: 'ADJUSTMENT', quantity: -20, unit: 'g', reason: 'Chef Tasting Quality Audit', orderId: null }
      ];
    } catch (e) {
      return [];
    }
  });

  // Track deducted orders to guarantee deduction happens exactly once per order
  const [deductedOrderIds, setDeductedOrderIds] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_inventory_deductions');
      return saved ? JSON.parse(saved) : ['KPMK-2026-8941', 'KPMK-2026-8942'];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_inventory_stock', JSON.stringify(ingredients));
    } catch (e) {
      console.error(e);
    }
  }, [ingredients]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_inventory_history', JSON.stringify(history));
    } catch (e) {
      console.error(e);
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_inventory_deductions', JSON.stringify(deductedOrderIds));
    } catch (e) {
      console.error(e);
    }
  }, [deductedOrderIds]);

  /**
   * Automated recipe-to-ingredient stock deduction on "Preparing" status
   * Executes EXACTLY ONCE per order ID
   */
  const deductIngredientsForOrder = (order) => {
    if (!order || !order.orderId) return false;
    if (deductedOrderIds.includes(order.orderId)) {
      // Already deducted, do not deduct again
      return false;
    }

    const orderItems = order.items || [];
    let stockUpdated = false;
    const newHistoryRecords = [];

    setIngredients(prevIngredients => {
      // Create a mutable copy of stock
      const updatedStock = prevIngredients.map(ing => ({ ...ing }));

      orderItems.forEach(item => {
        const dishId = item.id;
        const qty = item.quantity || 1;
        const recipe = RECIPE_INGREDIENT_MAP[dishId];

        if (recipe && recipe.length > 0) {
          recipe.forEach(requirement => {
            const needed = requirement.quantity * qty;
            const target = updatedStock.find(i => i.id === requirement.ingredientId);
            if (target) {
              target.currentStock = Math.max(0, Number((target.currentStock - needed).toFixed(2)));
              stockUpdated = true;
              newHistoryRecords.push({
                id: `tx-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
                date: new Date().toISOString(),
                ingredientName: target.name,
                type: 'DEDUCTION',
                quantity: needed,
                unit: target.unit,
                reason: `Kitchen prep for ${qty}x ${item.name}`,
                orderId: order.orderId
              });
            }
          });
        }
      });

      return updatedStock;
    });

    if (newHistoryRecords.length > 0) {
      setHistory(prev => [...newHistoryRecords, ...prev]);
    }

    // Mark order as deducted
    setDeductedOrderIds(prev => [...prev, order.orderId]);
    return true;
  };

  /**
   * Manual Stock In (Restock)
   */
  const stockIn = (ingredientId, amount, reason = 'Restock received') => {
    const qty = Number(amount);
    if (qty <= 0) return;

    let ingredientName = '';
    let unit = '';

    setIngredients(prev =>
      prev.map(ing => {
        if (ing.id === ingredientId) {
          ingredientName = ing.name;
          unit = ing.unit;
          return {
            ...ing,
            currentStock: Number((ing.currentStock + qty).toFixed(2)),
            lastRestocked: new Date().toISOString().split('T')[0]
          };
        }
        return ing;
      })
    );

    setHistory(prev => [
      {
        id: `tx-${Date.now()}`,
        date: new Date().toISOString(),
        ingredientName: ingredientName || 'Stock In',
        type: 'PURCHASE',
        quantity: qty,
        unit: unit,
        reason: reason,
        orderId: null
      },
      ...prev
    ]);
  };

  /**
   * Manual Stock Out (Wastage / Audit)
   */
  const stockOut = (ingredientId, amount, reason = 'Kitchen wastage / damaged') => {
    const qty = Number(amount);
    if (qty <= 0) return;

    let ingredientName = '';
    let unit = '';

    setIngredients(prev =>
      prev.map(ing => {
        if (ing.id === ingredientId) {
          ingredientName = ing.name;
          unit = ing.unit;
          return {
            ...ing,
            currentStock: Math.max(0, Number((ing.currentStock - qty).toFixed(2)))
          };
        }
        return ing;
      })
    );

    setHistory(prev => [
      {
        id: `tx-${Date.now()}`,
        date: new Date().toISOString(),
        ingredientName: ingredientName || 'Stock Out',
        type: 'ADJUSTMENT',
        quantity: -qty,
        unit: unit,
        reason: reason,
        orderId: null
      },
      ...prev
    ]);
  };

  /**
   * Add a new ingredient
   */
  const addIngredient = (ingredientData) => {
    const newIngredient = {
      id: `ing-${Date.now()}`,
      currentStock: Number(ingredientData.currentStock) || 0,
      minStock: Number(ingredientData.minStock) || 10,
      unitPrice: Number(ingredientData.unitPrice) || 0,
      lastRestocked: new Date().toISOString().split('T')[0],
      ...ingredientData
    };

    setIngredients(prev => [...prev, newIngredient]);
    return newIngredient;
  };

  /**
   * Update ingredient info (minStock, price, etc.)
   */
  const updateIngredient = (id, fields) => {
    setIngredients(prev =>
      prev.map(ing => (ing.id === id ? { ...ing, ...fields } : ing))
    );
  };

  /**
   * Delete ingredient
   */
  const deleteIngredient = (id) => {
    setIngredients(prev => prev.filter(ing => ing.id !== id));
  };

  // Helper: Low stock list
  const lowStockIngredients = ingredients.filter(i => i.currentStock <= i.minStock);

  return (
    <InventoryContext.Provider
      value={{
        ingredients,
        history,
        lowStockIngredients,
        deductIngredientsForOrder,
        stockIn,
        stockOut,
        addIngredient,
        updateIngredient,
        deleteIngredient,
        isOrderDeducted: (orderId) => deductedOrderIds.includes(orderId)
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
};
