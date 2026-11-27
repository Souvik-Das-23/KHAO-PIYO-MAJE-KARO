// Admin Mock Dataset & Historical Analytics Engine

export const HISTORICAL_ORDERS = [
  {
    orderId: "KPMK-2026-8942",
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(), // 35 mins ago (Today)
    customer: { name: "Rani Gayatri Devi", phone: "+91 98111 22334", email: "gayatri@heritage.com" },
    deliveryAddress: { street: "42 Civil Lines, Raj Niwas Marg", city: "New Delhi", pincode: "110054" },
    orderType: "delivery",
    paymentMethod: "UPI (Google Pay)",
    status: "Preparing Your Food",
    statusCode: 2,
    items: [
      { id: "item-1", name: "Galouti Kebab E-Khas", price: 640, quantity: 2, category: "starters" },
      { id: "item-11", name: "Awadhi Dum Murgh Biryani", price: 680, quantity: 1, category: "biryani" },
      { id: "item-14", name: "Truffle & Roasted Garlic Kulcha", price: 210, quantity: 2, category: "breads" }
    ],
    pricing: { subtotal: 2380, taxes: 119, serviceCharge: 95, deliveryFee: 0, discount: 200, grandTotal: 2394 }
  },
  {
    orderId: "KPMK-2026-8941",
    createdAt: new Date(Date.now() - 1000 * 60 * 95).toISOString(), // 1.5 hrs ago (Today)
    customer: { name: "Vikramaditya Roy", phone: "+91 98765 43210", email: "vikram@royaldining.com" },
    deliveryAddress: { street: "Suite 502, Barakhamba Road, Connaught Place", city: "New Delhi", pincode: "110001" },
    orderType: "delivery",
    paymentMethod: "Debit Card (Visa)",
    status: "Out for Delivery",
    statusCode: 4,
    items: [
      { id: "item-6", name: "Nalli Gosht Shahi Nihari", price: 820, quantity: 2, category: "mains" },
      { id: "item-15", name: "Awadhi Shahi Sheermaal", price: 190, quantity: 4, category: "breads" },
      { id: "item-20", name: "Kesari Shahi Tukda with Gold Leaf", price: 360, quantity: 1, category: "desserts" }
    ],
    pricing: { subtotal: 2760, taxes: 138, serviceCharge: 110, deliveryFee: 0, discount: 250, grandTotal: 2758 }
  },
  {
    orderId: "KPMK-2026-8940",
    createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(), // 3 hrs ago (Today)
    customer: { name: "Ananya Singhania", phone: "+91 98222 33445", email: "ananya@singhania.org" },
    deliveryAddress: { street: "12 Golf Links, Lodhi Estate", city: "New Delhi", pincode: "110003" },
    orderType: "takeaway",
    paymentMethod: "Cash on Delivery",
    status: "Delivered",
    statusCode: 5,
    items: [
      { id: "item-7", name: "Dal Makhani Kohinoor", price: 520, quantity: 2, category: "mains" },
      { id: "item-2", name: "Paneer Angara Tikka", price: 490, quantity: 1, category: "starters" },
      { id: "item-25", name: "Shahi Kulhad Masala Chai", price: 180, quantity: 2, category: "beverages" }
    ],
    pricing: { subtotal: 1890, taxes: 95, serviceCharge: 76, deliveryFee: 0, discount: 100, grandTotal: 1961 }
  },
  {
    orderId: "KPMK-2026-8939",
    createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(), // 4 hrs ago (Today)
    customer: { name: "Master Devendra Nath", phone: "+91 99110 55667", email: "devendra@nathholdings.in" },
    deliveryAddress: { street: "7 Chanakyapuri Diplomatic Enclave", city: "New Delhi", pincode: "110021" },
    orderType: "delivery",
    paymentMethod: "UPI (Paytm)",
    status: "Delivered",
    statusCode: 5,
    items: [
      { id: "item-12", name: "Gosht Dum Biryani E-Khas", price: 840, quantity: 2, category: "biryani" },
      { id: "item-5", name: "Amritsari Tawa Fish Tikka", price: 690, quantity: 1, category: "starters" }
    ],
    pricing: { subtotal: 2370, taxes: 119, serviceCharge: 95, deliveryFee: 0, discount: 0, grandTotal: 2584 }
  },
  {
    orderId: "KPMK-2026-8938",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(), // Yesterday
    customer: { name: "Rajeshwar Sen", phone: "+91 97111 88990", email: "chef.sen@gastronome.com" },
    deliveryAddress: { street: "18 Friends Colony East", city: "New Delhi", pincode: "110065" },
    orderType: "delivery",
    paymentMethod: "Credit Card (Amex)",
    status: "Delivered",
    statusCode: 5,
    items: [
      { id: "item-8", name: "Old Delhi Shahi Butter Chicken", price: 680, quantity: 2, category: "mains" },
      { id: "item-14", name: "Truffle & Roasted Garlic Kulcha", price: 210, quantity: 3, category: "breads" },
      { id: "item-23", name: "Gulab-E-Noor Sherbet", price: 240, quantity: 2, category: "beverages" }
    ],
    pricing: { subtotal: 2470, taxes: 124, serviceCharge: 99, deliveryFee: 0, discount: 200, grandTotal: 2493 }
  },
  {
    orderId: "KPMK-2026-8937",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(), // Yesterday
    customer: { name: "Kavita Kapoor", phone: "+91 98100 44332", email: "kavita.k@kapoorlaw.com" },
    deliveryAddress: { street: "22 Sundar Nagar", city: "New Delhi", pincode: "110003" },
    orderType: "delivery",
    paymentMethod: "UPI (PhonePe)",
    status: "Delivered",
    statusCode: 5,
    items: [
      { id: "item-17", name: "Crispy Chilli Paneer Dry", price: 460, quantity: 1, category: "chinese" },
      { id: "item-18", name: "Chilli Garlic Chicken Hakka Noodles", price: 490, quantity: 2, category: "chinese" }
    ],
    pricing: { subtotal: 1440, taxes: 72, serviceCharge: 58, deliveryFee: 0, discount: 100, grandTotal: 1470 }
  },
  {
    orderId: "KPMK-2026-8935",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days ago
    customer: { name: "Siddharth Birla", phone: "+91 98444 11223", email: "siddharth@birlagroup.com" },
    deliveryAddress: { street: "8 Amrita Shergill Marg", city: "New Delhi", pincode: "110003" },
    orderType: "delivery",
    paymentMethod: "Credit Card (Mastercard)",
    status: "Delivered",
    statusCode: 5,
    items: [
      { id: "item-1", name: "Galouti Kebab E-Khas", price: 640, quantity: 4, category: "starters" },
      { id: "item-6", name: "Nalli Gosht Shahi Nihari", price: 820, quantity: 2, category: "mains" },
      { id: "item-11", name: "Awadhi Dum Murgh Biryani", price: 680, quantity: 2, category: "biryani" }
    ],
    pricing: { subtotal: 5560, taxes: 278, serviceCharge: 222, deliveryFee: 0, discount: 400, grandTotal: 5660 }
  },
  {
    orderId: "KPMK-2026-8930",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(), // 5 days ago
    customer: { name: "Pooja Varma", phone: "+91 99888 77665", email: "pooja.varma@varmadesign.in" },
    deliveryAddress: { street: "14 Vasant Vihar Block A", city: "New Delhi", pincode: "110057" },
    orderType: "takeaway",
    paymentMethod: "Cash on Delivery",
    status: "Delivered",
    statusCode: 5,
    items: [
      { id: "item-4", name: "Dahi Ke Kebab Awadhi", price: 440, quantity: 2, category: "starters" },
      { id: "item-9", name: "Paneer Lababdar Shahi", price: 540, quantity: 1, category: "mains" },
      { id: "item-21", name: "Zafrani Phirni in Clay Kasora", price: 290, quantity: 2, category: "desserts" }
    ],
    pricing: { subtotal: 2000, taxes: 100, serviceCharge: 80, deliveryFee: 0, discount: 200, grandTotal: 1980 }
  },
  {
    orderId: "KPMK-2026-8920",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(), // 12 days ago
    customer: { name: "Arjun Mittal", phone: "+91 98111 99000", email: "arjun.m@mittallaw.in" },
    deliveryAddress: { street: "5 Panchsheel Park North", city: "New Delhi", pincode: "110017" },
    orderType: "delivery",
    paymentMethod: "UPI (Google Pay)",
    status: "Delivered",
    statusCode: 5,
    items: [
      { id: "item-7", name: "Dal Makhani Kohinoor", price: 520, quantity: 3, category: "mains" },
      { id: "item-14", name: "Truffle & Roasted Garlic Kulcha", price: 210, quantity: 6, category: "breads" }
    ],
    pricing: { subtotal: 2820, taxes: 141, serviceCharge: 113, deliveryFee: 0, discount: 200, grandTotal: 2874 }
  },
  {
    orderId: "KPMK-2026-8910",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 22).toISOString(), // 22 days ago
    customer: { name: "Harshvardhan Kapoor", phone: "+91 97110 33445", email: "hvk@kapoorindustries.com" },
    deliveryAddress: { street: "11 Maharani Bagh", city: "New Delhi", pincode: "110065" },
    orderType: "delivery",
    paymentMethod: "Credit Card (Visa)",
    status: "Delivered",
    statusCode: 5,
    items: [
      { id: "item-12", name: "Gosht Dum Biryani E-Khas", price: 840, quantity: 4, category: "biryani" },
      { id: "item-1", name: "Galouti Kebab E-Khas", price: 640, quantity: 3, category: "starters" }
    ],
    pricing: { subtotal: 5280, taxes: 264, serviceCharge: 211, deliveryFee: 0, discount: 400, grandTotal: 5355 }
  }
];

export const ADMIN_NOTIFICATIONS = [
  {
    id: "notif-1",
    type: "order",
    title: "New Royal Feast Order #KPMK-2026-8942",
    message: "Rani Gayatri Devi ordered 5 items (₹2,394) via UPI.",
    time: "10 mins ago",
    unread: true
  },
  {
    id: "notif-2",
    type: "reservation",
    title: "VIP Courtyard Table Requested",
    message: "Party of 8 for Candlelight Dinner tomorrow 08:30 PM (Live Sitar).",
    time: "25 mins ago",
    unread: true
  },
  {
    id: "notif-3",
    type: "inventory",
    title: "Low Inventory Warning: Pure Kashmir Saffron",
    message: "Remaining stock is 45 grams (Threshold: 50g). Automatic reorder advised.",
    time: "1 hour ago",
    unread: true
  },
  {
    id: "notif-4",
    type: "system",
    title: "Bilona Ghee Batch Restocked",
    message: "50kg certified Vedic A2 Cow Ghee accepted at the Haveli pantry.",
    time: "4 hours ago",
    unread: false
  }
];

export const MOCK_INVENTORY = [
  { id: "inv-1", name: "Pure Kashmir Mogra Saffron", category: "Botanicals", stock: "45 g", status: "Low Stock", reorderLevel: "50 g" },
  { id: "inv-2", name: "A2 Vedic Churned Desi Ghee", category: "Dairy", stock: "48 kg", status: "In Stock", reorderLevel: "15 kg" },
  { id: "inv-3", name: "Aged Kohinoor Basmati Rice", category: "Grains", stock: "120 kg", status: "In Stock", reorderLevel: "30 kg" },
  { id: "inv-4", name: "Damask Rose Ittar Infusion", category: "Fragrances", stock: "1.2 L", status: "In Stock", reorderLevel: "0.5 L" },
  { id: "inv-5", name: "Hand-Crushed Green Cardamom", category: "Botanicals", stock: "8 kg", status: "In Stock", reorderLevel: "2 kg" },
  { id: "inv-6", name: "Unpasteurized Malai Paneer", category: "Dairy", stock: "14 kg", status: "Low Stock", reorderLevel: "20 kg" }
];

export const MOCK_RESERVATIONS = [
  { id: "res-1", guest: "Maharaja Vikramaditya", guests: 6, area: "The Saffron Courtyard", slot: "Today 08:30 PM", status: "Confirmed", phone: "+91 98111 22334" },
  { id: "res-2", guest: "Ambassador Laurent Dupont", guests: 4, area: "The Royal Diwan", slot: "Tomorrow 01:30 PM", status: "Confirmed", phone: "+91 98777 66554" },
  { id: "res-3", guest: "Meera Singhania", guests: 2, area: "The Open Tandoor Hearth", slot: "Tomorrow 08:00 PM", status: "Pending", phone: "+91 98222 33445" },
  { id: "res-4", guest: "Chef Rajeshwar Sen", guests: 8, area: "Private Royal Suite", slot: "Sunday 07:30 PM", status: "Confirmed", phone: "+91 97111 88990" }
];

/**
 * Filter orders based on date selection
 */
export const filterOrdersByDateRange = (allOrders, rangeKey) => {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  return allOrders.filter(order => {
    const orderDate = new Date(order.createdAt);

    switch (rangeKey) {
      case "today":
        return orderDate >= startOfToday;
      case "yesterday": {
        const startOfYesterday = new Date(startOfToday.getTime() - 24 * 60 * 60 * 1000);
        return orderDate >= startOfYesterday && orderDate < startOfToday;
      }
      case "7days": {
        const sevenDaysAgo = new Date(startOfToday.getTime() - 7 * 24 * 60 * 60 * 1000);
        return orderDate >= sevenDaysAgo;
      }
      case "30days": {
        const thirtyDaysAgo = new Date(startOfToday.getTime() - 30 * 24 * 60 * 60 * 1000);
        return orderDate >= thirtyDaysAgo;
      }
      case "this_month": {
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        return orderDate >= startOfMonth;
      }
      case "all":
      default:
        return true;
    }
  });
};
