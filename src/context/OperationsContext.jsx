import React, { createContext, useContext, useState, useEffect } from 'react';
import { useInventory } from './InventoryContext';

const OperationsContext = createContext(null);

export const INITIAL_SUPPLIERS = [
  {
    id: 'sup-1',
    name: 'Kashmir Saffron & Spice Guild',
    contactPerson: 'Mirza Bashir Ahmed',
    phone: '+91 94190 88210',
    email: 'bashir@pamporesaffron.in',
    category: 'Spices & Vark',
    address: 'Historic Saffron Market, Pampore, Jammu & Kashmir',
    gstin: '01AABCK1234F1Z8',
    balance: 42500, // outstanding balance
    status: 'Active'
  },
  {
    id: 'sup-2',
    name: 'Vedic Gir Dairy & Ghee Collective',
    contactPerson: 'Sukhdev Patel',
    phone: '+91 98250 44321',
    email: 'sukhdev@girbilona.farm',
    category: 'Dairy & Bilona Ghee',
    address: 'Survey 14, Saurashtra Gir Organic Sanctuary, Gujarat',
    gstin: '24BBBCD5678G2Z1',
    balance: 28400,
    status: 'Active'
  },
  {
    id: 'sup-3',
    name: 'Malabar Heritage Spices Consortium',
    contactPerson: 'K. V. Ramanathan',
    phone: '+91 94470 12890',
    email: 'ramanathan@malabarspices.com',
    category: 'Cardamom & Whole Spices',
    address: 'Spice Hill Road, Idukki, Kerala',
    gstin: '32CCCDE9012H3Z4',
    balance: 0,
    status: 'Active'
  },
  {
    id: 'sup-4',
    name: 'Royal Delhi Fine Poultry & Halal Meats',
    contactPerson: 'Mohammad Tariq',
    phone: '+91 98110 33441',
    email: 'tariq@delhimeats.in',
    category: 'Fresh Lamb & Chicken',
    address: 'Near Turkman Gate, Chandni Chowk, Old Delhi',
    gstin: '07DDDEF3456I4Z7',
    balance: 65000,
    status: 'Active'
  },
  {
    id: 'sup-5',
    name: 'Delhi Awadh Flour & Grains Mill',
    contactPerson: 'Ghanshyamdas Agarwal',
    phone: '+91 98101 77652',
    email: 'sales@delhigrains.co.in',
    category: 'Basmati Rice & Shahi Maida',
    address: 'Plot 44, Lawrence Road Industrial Area, Delhi',
    gstin: '07EEEFG7890J5Z0',
    balance: 15200,
    status: 'Active'
  },
  {
    id: 'sup-6',
    name: 'Kumhar Pottery Handcrafts Guild',
    contactPerson: 'Ramchandra Prajapati',
    phone: '+91 99990 12349',
    email: 'ramchandra@potterycraft.in',
    category: 'Handmade Clay Handis',
    address: 'Uttam Nagar Pottery Cluster, New Delhi',
    gstin: '07FFFFG1234K6Z3',
    balance: 3800,
    status: 'Active'
  }
];

export const INITIAL_PURCHASES = [
  {
    id: 'po-1029',
    invoiceNumber: 'INV-2026-VDF-091',
    supplierId: 'sup-2',
    supplierName: 'Vedic Gir Dairy & Ghee Collective',
    date: '2026-03-22',
    status: 'Received',
    paymentStatus: 'Paid',
    items: [
      { ingredientId: 'ing-2', name: 'Gir Cow Cultured A2 Bilona Ghee', quantity: 15, unit: 'kg', unitPrice: 1450, total: 21750 },
      { ingredientId: 'ing-6', name: 'Fresh Organic Malai Paneer', quantity: 20, unit: 'kg', unitPrice: 380, total: 7600 }
    ],
    subtotal: 29350,
    tax: 1467.5,
    grandTotal: 30817.5,
    notes: 'Received in sealed tin containers at 7 AM. Quality batch inspected by Head Chef.'
  },
  {
    id: 'po-1028',
    invoiceNumber: 'INV-2026-RDF-442',
    supplierId: 'sup-4',
    supplierName: 'Royal Delhi Fine Poultry & Halal Meats',
    date: '2026-03-24',
    status: 'Received',
    paymentStatus: 'Unpaid',
    items: [
      { ingredientId: 'ing-4', name: 'Fresh Prime Lamb Cuts & Nalli', quantity: 30, unit: 'kg', unitPrice: 720, total: 21600 },
      { ingredientId: 'ing-5', name: 'Tender Farm Chicken Cuts', quantity: 40, unit: 'kg', unitPrice: 260, total: 10400 }
    ],
    subtotal: 32000,
    tax: 0,
    grandTotal: 32000,
    notes: 'Inspected under refrigerated vehicle standards.'
  },
  {
    id: 'po-1027',
    invoiceNumber: 'INV-2026-KSS-012',
    supplierId: 'sup-1',
    supplierName: 'Kashmir Saffron & Spice Guild',
    date: '2026-03-15',
    status: 'Received',
    paymentStatus: 'Partial',
    items: [
      { ingredientId: 'ing-1', name: 'Pure Kashmiri Mongra Saffron', quantity: 500, unit: 'g', unitPrice: 280, total: 140000 }
    ],
    subtotal: 140000,
    tax: 7000,
    grandTotal: 147000,
    notes: 'Grade 1 GI-tagged Mongra. Lab tested purity certificate enclosed.'
  }
];

export const INITIAL_EXPENSES = [
  // Regular Expenses
  { id: 'exp-1', category: 'Regular', type: 'Rent & Lease', title: 'Haveli Property Monthly Lease', amount: 185000, date: '2026-03-01', paymentMethod: 'Bank Transfer (NEFT)', status: 'Paid', receiptNo: 'LEASE-MAR-2026', recurring: true },
  { id: 'exp-2', category: 'Regular', type: 'Staff Salaries', title: 'Kitchen & Service Guild Payroll (14 Staff)', amount: 465000, date: '2026-03-05', paymentMethod: 'Bank Direct Deposit', status: 'Paid', receiptNo: 'PAYROLL-MAR-2026', recurring: true },
  { id: 'exp-3', category: 'Regular', type: 'Electricity & Power', title: 'BSES Commercial Power Grid Bill', amount: 48200, date: '2026-03-10', paymentMethod: 'Corporate NetBanking', status: 'Paid', receiptNo: 'BSES-8829104', recurring: true },
  { id: 'exp-4', category: 'Regular', type: 'Water Supply', title: 'Delhi Jal Board Commercial Supply', amount: 8400, date: '2026-03-12', paymentMethod: 'UPI', status: 'Paid', receiptNo: 'DJB-449102', recurring: true },
  { id: 'exp-5', category: 'Regular', type: 'Internet & POS Cloud', title: 'Airtel Enterprise Fiber & Telecom', amount: 4500, date: '2026-03-14', paymentMethod: 'Corporate Card', status: 'Paid', receiptNo: 'AIRTEL-0994', recurring: true },
  { id: 'exp-6', category: 'Regular', type: 'Commercial LPG Cylinder', title: 'Commercial 19kg Gas Cylinders (8 units)', amount: 14400, date: '2026-03-21', paymentMethod: 'Cash / Cheque', status: 'Paid', receiptNo: 'HP-LPG-9921', recurring: true },

  // Extra / Operational Expenses
  { id: 'exp-7', category: 'Extra', type: 'Equipment Repairs', title: 'Tandoor Oven Refractory Clay Relining', amount: 16500, date: '2026-03-18', paymentMethod: 'UPI', status: 'Paid', receiptNo: 'REP-0492', notes: 'Repaired by traditional clay mason from Meerut.' },
  { id: 'exp-8', category: 'Extra', type: 'Emergency Transport', title: 'Cold-Chain Van Rush Refrigerant Refill', amount: 6800, date: '2026-03-20', paymentMethod: 'Cash', status: 'Paid', receiptNo: 'VAN-REF-11', notes: 'Emergency maintenance before dinner rush.' },
  { id: 'exp-9', category: 'Extra', type: 'Sanitation & Pest Control', title: 'Monthly Organic Herbal Fumigation', amount: 9500, date: '2026-03-16', paymentMethod: 'UPI', status: 'Paid', receiptNo: 'SAN-3382', notes: 'Food safety audit compliance certificate renewed.' },
  { id: 'exp-10', category: 'Extra', type: 'Packaging & Print', title: 'Embossed Royal Foil Takeaway Bags (2,000 pcs)', amount: 24000, date: '2026-03-22', paymentMethod: 'Bank Transfer', status: 'Paid', receiptNo: 'PKG-7749', notes: 'Gold stamped logo on recycled ivory craft paper.' }
];

export const OperationsProvider = ({ children }) => {
  const { stockIn } = useInventory();

  // Suppliers
  const [suppliers, setSuppliers] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_suppliers');
      return saved ? JSON.parse(saved) : INITIAL_SUPPLIERS;
    } catch (e) {
      return INITIAL_SUPPLIERS;
    }
  });

  // Purchase Orders
  const [purchases, setPurchases] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_purchases');
      return saved ? JSON.parse(saved) : INITIAL_PURCHASES;
    } catch (e) {
      return INITIAL_PURCHASES;
    }
  });

  // Track POs whose inventory has been credited to avoid double increment
  const [creditedPOIds, setCreditedPOIds] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_credited_pos');
      return saved ? JSON.parse(saved) : ['po-1029', 'po-1028', 'po-1027'];
    } catch (e) {
      return ['po-1029', 'po-1028', 'po-1027'];
    }
  });

  // Expenses
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_expenses');
      return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
    } catch (e) {
      return INITIAL_EXPENSES;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_suppliers', JSON.stringify(suppliers));
    } catch (e) {
      console.error(e);
    }
  }, [suppliers]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_purchases', JSON.stringify(purchases));
    } catch (e) {
      console.error(e);
    }
  }, [purchases]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_credited_pos', JSON.stringify(creditedPOIds));
    } catch (e) {
      console.error(e);
    }
  }, [creditedPOIds]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_expenses', JSON.stringify(expenses));
    } catch (e) {
      console.error(e);
    }
  }, [expenses]);

  /* ------------------- SUPPLIER CRUD ------------------- */
  const addSupplier = (supData) => {
    const newSup = {
      id: `sup-${Date.now()}`,
      balance: Number(supData.balance) || 0,
      status: 'Active',
      ...supData
    };
    setSuppliers(prev => [...prev, newSup]);
    return newSup;
  };

  const updateSupplier = (id, fields) => {
    setSuppliers(prev =>
      prev.map(s => (s.id === id ? { ...s, ...fields } : s))
    );
  };

  const deleteSupplier = (id) => {
    setSuppliers(prev => prev.filter(s => s.id !== id));
  };

  const recordSupplierPayment = (supplierId, amount) => {
    const payAmt = Number(amount);
    setSuppliers(prev =>
      prev.map(s => {
        if (s.id === supplierId) {
          const newBal = Math.max(0, s.balance - payAmt);
          return { ...s, balance: newBal };
        }
        return s;
      })
    );
  };

  /* ------------------- PURCHASE CRUD & STOCK UPDATE ------------------- */
  const createPurchase = (poData) => {
    const poId = `po-${Date.now()}`;
    const subtotal = poData.items.reduce((sum, item) => sum + (Number(item.quantity) * Number(item.unitPrice)), 0);
    const tax = Math.round(subtotal * 0.05); // 5% GST on commercial raw food
    const grandTotal = subtotal + tax;

    const newPO = {
      id: poId,
      invoiceNumber: poData.invoiceNumber || `INV-${Date.now()}`,
      supplierId: poData.supplierId,
      supplierName: poData.supplierName || 'Preferred Supplier',
      date: poData.date || new Date().toISOString().split('T')[0],
      status: poData.status || 'Received',
      paymentStatus: poData.paymentStatus || 'Unpaid',
      items: poData.items,
      subtotal,
      tax,
      grandTotal,
      notes: poData.notes || 'Purchased for royal kitchen inventory replenishment'
    };

    // If status is 'Received' and not yet credited to inventory, stockIn each item!
    if (newPO.status === 'Received' && !creditedPOIds.includes(poId)) {
      newPO.items.forEach(item => {
        stockIn(item.ingredientId, item.quantity, `Purchase Order #${newPO.invoiceNumber}`);
      });
      setCreditedPOIds(prev => [...prev, poId]);
    }

    // Update supplier balance if unpaid or partial
    if (newPO.paymentStatus === 'Unpaid') {
      setSuppliers(prev =>
        prev.map(s => (s.id === newPO.supplierId ? { ...s, balance: s.balance + grandTotal } : s))
      );
    }

    setPurchases(prev => [newPO, ...prev]);
    return newPO;
  };

  const updatePurchaseStatus = (poId, status, paymentStatus) => {
    setPurchases(prev =>
      prev.map(po => {
        if (po.id === poId) {
          // If transitioning to Received and not yet credited
          if (status === 'Received' && !creditedPOIds.includes(poId)) {
            po.items.forEach(item => {
              stockIn(item.ingredientId, item.quantity, `Purchase Order #${po.invoiceNumber}`);
            });
            setCreditedPOIds(c => [...c, poId]);
          }
          return {
            ...po,
            status: status || po.status,
            paymentStatus: paymentStatus || po.paymentStatus
          };
        }
        return po;
      })
    );
  };

  const deletePurchase = (poId) => {
    setPurchases(prev => prev.filter(p => p.id !== poId));
  };

  /* ------------------- EXPENSE CRUD ------------------- */
  const addExpense = (expData) => {
    const newExp = {
      id: `exp-${Date.now()}`,
      category: expData.category || 'Regular', // 'Regular' | 'Extra'
      amount: Number(expData.amount) || 0,
      date: expData.date || new Date().toISOString().split('T')[0],
      status: 'Paid',
      receiptNo: expData.receiptNo || `REC-${Math.floor(1000 + Math.random() * 9000)}`,
      ...expData
    };
    setExpenses(prev => [newExp, ...prev]);
    return newExp;
  };

  const updateExpense = (id, fields) => {
    setExpenses(prev =>
      prev.map(e => (e.id === id ? { ...e, ...fields } : e))
    );
  };

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  return (
    <OperationsContext.Provider
      value={{
        suppliers,
        purchases,
        expenses,
        addSupplier,
        updateSupplier,
        deleteSupplier,
        recordSupplierPayment,
        createPurchase,
        updatePurchaseStatus,
        deletePurchase,
        addExpense,
        updateExpense,
        deleteExpense
      }}
    >
      {children}
    </OperationsContext.Provider>
  );
};

export const useOperations = () => {
  const context = useContext(OperationsContext);
  if (!context) {
    throw new Error('useOperations must be used within an OperationsProvider');
  }
  return context;
};
