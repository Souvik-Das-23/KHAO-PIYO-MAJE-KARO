// Comprehensive mock dataset for Khao Piyo Maje Karo

export const RESTAURANT_INFO = {
  name: "Khao Piyo Maje Karo",
  tagline: "The Art of Slow Dining & Royal Indian Heritage",
  shortDesc: "Experience an ode to timeless Awadhi, Mughlai, and North Indian culinary craftsmanship. Cooked slowly over embers, spiced with artisanal hand-ground masalas.",
  phone: "+91 98765 43210",
  email: "concierge@khaopiyomajekaro.com",
  address: "Heritage Lane, 42 Civil Lines, Near Royal Clock Tower, New Delhi 110054",
  timings: {
    lunch: "12:00 PM – 03:30 PM",
    dinner: "07:00 PM – 11:30 PM",
    days: "Monday – Sunday (All 7 Days)"
  },
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tripadvisor: "https://tripadvisor.com"
  }
};

export const CATEGORIES = [
  { id: "all", name: "All Items", icon: "Utensils" },
  { id: "starters", name: "Starters", icon: "Flame" },
  { id: "mains", name: "Main Course", icon: "Soup" },
  { id: "biryani", name: "Biryani & Rice", icon: "Sparkles" },
  { id: "breads", name: "Indian Breads", icon: "Disc" },
  { id: "chinese", name: "Chinese", icon: "Boxes" },
  { id: "desserts", name: "Desserts", icon: "Cake" },
  { id: "beverages", name: "Beverages", icon: "Coffee" },
];

export const MENU_ITEMS = [
  // --- STARTERS ---
  {
    id: "item-1",
    name: "Galouti Kebab E-Khas",
    category: "starters",
    price: 640,
    rating: 4.9,
    reviewsCount: 142,
    spiceLevel: "Mild",
    isVeg: false,
    isChefSpecial: true,
    isPopular: true,
    prepTime: "25 mins",
    shortDescription: "Melt-in-mouth smoked lamb patties infused with 32 secret spices, served on sheermaal blinis with mint caviar.",
    description: "Originating in the royal kitchens of the Nawabs of Awadh, our Galouti Kebab is crafted with pasture-raised lamb minced eight times, smoked with dried cloves and burning wood charcoal, and perfumed with pure Kashmiri saffron, dried rose petals, and hand-ground green cardamom.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    tags: ["Signature", "Awadhi", "Royal"],
    nutrition: { calories: "380 kcal", protein: "28g", carbs: "8g" },
    ingredients: ["Minced Lamb", "Raw Papaya", "Kashmiri Saffron", "Shahi Zeera", "Rose Petals", "Ghee", "Cloves", "Green Cardamom"],
    portionOptions: [
      { id: "regular", name: "Regular (4 pcs, Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Royal Platter (8 pcs, Serves 3-4)", priceModifier: 480 }
    ],
    availableAddons: [
      { id: "sheermaal-addon", name: "Warm Artisanal Sheermaal (2 pcs)", price: 95 },
      { id: "mint-caviar", name: "Extra Mint Caviar & Sirka Onions", price: 60 },
      { id: "burani-raita", name: "Smoked Garlic Burani Raita", price: 80 }
    ],
    customizationOptions: [
      "Traditional Awadhi Mild",
      "Extra Smoked Clove Infusion",
      "Low Desi Ghee Finish",
      "No Onion & Garlic Chutney"
    ]
  },
  {
    id: "item-2",
    name: "Paneer Angara Tikka",
    category: "starters",
    price: 490,
    rating: 4.8,
    reviewsCount: 98,
    spiceLevel: "Medium",
    isVeg: true,
    isChefSpecial: false,
    isPopular: true,
    prepTime: "20 mins",
    shortDescription: "Fresh malai paneer steeped in roasted mustard oil, Kashmiri chilli, hung curd, and smoked over wood charcoal.",
    description: "Tender cubes of farm-fresh cottage cheese marinated for 12 hours in hand-beaten yogurt infused with Deggi Mirch, black salt, and freshly crushed coriander seeds, tandoor-roasted with charred bell peppers and sweet red onions.",
    image: "https://images.unsplash.com/photo-1567184109191-37764e7fadd9?auto=format&fit=crop&w=800&q=80",
    tags: ["Vegetarian", "Tandoor", "Must-Try"],
    nutrition: { calories: "320 kcal", protein: "20g", carbs: "12g" },
    ingredients: ["Malai Paneer", "Hung Curd", "Kashmiri Chilli", "Mustard Oil", "Kasuri Methi", "Charred Bell Peppers"],
    portionOptions: [
      { id: "regular", name: "Standard Skewer (6 pcs, Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Grand Skewer (10 pcs, Serves 3-4)", priceModifier: 320 }
    ],
    availableAddons: [
      { id: "mint-chutney", name: "Extra Dhaniya-Pudina Chutney", price: 45 },
      { id: "roomali-side", name: "Soft Roomali Roti (2 pcs)", price: 70 },
      { id: "extra-paneer", name: "Additional 2 Charred Paneer Cubes", price: 120 }
    ],
    customizationOptions: [
      "Medium Spice (Chef Signature)",
      "Extra Spicy Angara Fire",
      "Jain Preparation (No Onion / Garlic)",
      "Well-Done Charcoal Char"
    ]
  },
  {
    id: "item-3",
    name: "Murgh Malai Peshawari Chaap",
    category: "starters",
    price: 580,
    rating: 4.9,
    reviewsCount: 115,
    spiceLevel: "Mild",
    isVeg: false,
    isChefSpecial: true,
    isPopular: false,
    prepTime: "22 mins",
    shortDescription: "Boneless chicken thighs marinated in double cream, green cardamom, and white pepper, charred in clay pit.",
    description: "A decadent heirloom starter. Tender boneless chicken pieces basted with reduced heavy cream, royal cashew paste, crushed mace, and a splash of aromatic screwpine water before gentle tandoor searing.",
    image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&w=800&q=80",
    tags: ["Creamy", "Mild", "Royal"],
    nutrition: { calories: "450 kcal", protein: "34g", carbs: "6g" },
    ingredients: ["Chicken Thighs", "Double Cream", "Cashew Paste", "White Pepper", "Mace", "Green Cardamom", "Kewra"],
    portionOptions: [
      { id: "regular", name: "Regular (6 pcs, Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Family Platter (10 pcs, Serves 3-4)", priceModifier: 390 }
    ],
    availableAddons: [
      { id: "malai-dip", name: "Rich Garlic Malai Dip", price: 65 },
      { id: "butter-naan-mini", name: "Mini Butter Naan", price: 60 }
    ],
    customizationOptions: [
      "Ultra Mild & Creamy",
      "Hint of Green Chilli Pepper",
      "Extra Crispy Edges"
    ]
  },
  {
    id: "item-4",
    name: "Dahi Ke Kebab Awadhi",
    category: "starters",
    price: 440,
    rating: 4.7,
    reviewsCount: 84,
    spiceLevel: "Mild",
    isVeg: true,
    isChefSpecial: false,
    isPopular: true,
    prepTime: "18 mins",
    shortDescription: "Crispy crusted golden croquettes stuffed with hung yogurt, roasted cumin, pomegranate seeds, and fresh coriander.",
    description: "Delicate dumplings crafted from 24-hour hung Greek curd, seasoned with roasted cumin, finely chopped ginger, fresh mint, and sweet ruby pomegranate pearls, shallow fried in pure desi ghee.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    tags: ["Vegetarian", "Crispy", "Classic"],
    nutrition: { calories: "290 kcal", protein: "14g", carbs: "18g" },
    ingredients: ["Hung Curd", "Cottage Cheese", "Pomegranate Seeds", "Roasted Cumin", "Green Chillies", "Desi Ghee"],
    portionOptions: [
      { id: "regular", name: "Portion (6 pcs, Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Dastarkhwan Share (10 pcs, Serves 3-4)", priceModifier: 290 }
    ],
    availableAddons: [
      { id: "saunth-chutney", name: "Sweet Tamarind Saunth Chutney", price: 40 },
      { id: "mint-dip", name: "Fresh Mint & Coriander Chutney", price: 40 }
    ],
    customizationOptions: [
      "Standard Crisp",
      "Extra Crispy Golden Crust",
      "Jain Preparation"
    ]
  },
  {
    id: "item-5",
    name: "Amritsari Tawa Fish Tikka",
    category: "starters",
    price: 690,
    rating: 4.9,
    reviewsCount: 167,
    spiceLevel: "Medium",
    isVeg: false,
    isChefSpecial: true,
    isPopular: true,
    prepTime: "20 mins",
    shortDescription: "Fresh river sole fish fillet crisped with carom seeds (ajwain), crushed black pepper, and lemon drizzle.",
    description: "Flaky freshwater river sole fillets marinated in freshly ground ajwain, turmeric, ginger garlic paste, and roasted gram flour, flash crisped on a heavy cast iron tawa with spiced clarified butter.",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
    tags: ["Seafood", "Signature", "Ajwain"],
    nutrition: { calories: "340 kcal", protein: "38g", carbs: "4g" },
    ingredients: ["River Sole Fish", "Ajwain (Carom)", "Kashmiri Chilli", "Besan", "Lemon Juice", "Rock Salt", "Mustard Oil"],
    portionOptions: [
      { id: "regular", name: "Regular Fillet (Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Royal Catch (Double Portion, Serves 3-4)", priceModifier: 550 }
    ],
    availableAddons: [
      { id: "radish-lachha", name: "Mooli Lachha Salad & Sirka Pyaz", price: 50 },
      { id: "amritsari-dip", name: "Spicy Mint Tawa Dip", price: 45 }
    ],
    customizationOptions: [
      "Medium Spicy Crisp",
      "Extra Tangy Lemon & Chaat Masala",
      "Less Oil Tawa Griddle"
    ]
  },

  // --- MAIN COURSE ---
  {
    id: "item-6",
    name: "Nalli Gosht Shahi Nihari",
    category: "mains",
    price: 820,
    rating: 5.0,
    reviewsCount: 210,
    spiceLevel: "Medium",
    isVeg: false,
    isChefSpecial: true,
    isPopular: true,
    prepTime: "35 mins",
    shortDescription: "Slow-simmered lamb shanks in rich velvet marrow broth garnished with ginger matchsticks and caramelized shallots.",
    description: "The pinnacle of royal slow cooking. Tender lamb shanks stewed overnight in sealed brass handis with aromatic roots, bone marrow reduction, and a touch of kewra water. Basted with saffron ghee.",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
    tags: ["Heritage", "Slow-Cooked", "Bestseller"],
    nutrition: { calories: "540 kcal", protein: "42g", carbs: "14g" },
    ingredients: ["Lamb Shanks", "Bone Marrow Stock", "Kewra Water", "Potli Masala", "Ginger Juliennes", "Bilona Ghee", "Brown Shallots"],
    portionOptions: [
      { id: "regular", name: "Portion (2 Shanks, Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Grand Handi (4 Shanks, Serves 3-4)", priceModifier: 690 }
    ],
    availableAddons: [
      { id: "khameeri-roti", name: "Hot Khameeri Roti (2 pcs)", price: 80 },
      { id: "extra-tarri", name: "Bowl of Slow Simmered Nihari Gravy", price: 180 },
      { id: "bone-marrow-extra", name: "Extra Roasted Bone Marrow Boat", price: 220 }
    ],
    customizationOptions: [
      "Traditional Rich Ghee Tarri",
      "Light Broth (Reduced Fat)",
      "Extra Ginger & Green Chilli Garnish"
    ]
  },
  {
    id: "item-7",
    name: "Dal Makhani Kohinoor",
    category: "mains",
    price: 520,
    rating: 4.9,
    reviewsCount: 380,
    spiceLevel: "Mild",
    isVeg: true,
    isChefSpecial: true,
    isPopular: true,
    prepTime: "15 mins",
    shortDescription: "Black urad lentils simmered for 36 hours over charcoal with slow-churned white butter and vine-ripened tomatoes.",
    description: "Our signature vegetarian crown jewel. Handpicked black lentils and kidney beans slow-cooked with fresh cream, artisanal butter, and subtle aromatic smoke. Velvety, buttery, and utterly irresistible.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    tags: ["Legendary", "Vegetarian", "36-Hour Simmer"],
    nutrition: { calories: "410 kcal", protein: "18g", carbs: "38g" },
    ingredients: ["Black Urad Dal", "Kashmiri Rajma", "Fresh Tomato Puree", "White Butter (Makhan)", "Cream", "Kasuri Methi", "Deggi Mirch"],
    portionOptions: [
      { id: "regular", name: "Clay Handi (Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Royal Copper Pot (Serves 3-4)", priceModifier: 360 }
    ],
    availableAddons: [
      { id: "butter-naan", name: "Clay Tandoor Butter Naan (2 pcs)", price: 90 },
      { id: "white-butter-cube", name: "Extra Fresh White Makhan Dollop", price: 50 },
      { id: "sirka-pyaz", name: "Pickled Baby Shallots & Green Chillies", price: 40 }
    ],
    customizationOptions: [
      "Classic Creamy & Mild",
      "Less Cream (Homestyle Feel)",
      "Jain Preparation (No Onion / Garlic)",
      "Smoked Charcoal Dhungar Finish"
    ]
  },
  {
    id: "item-8",
    name: "Old Delhi Shahi Butter Chicken",
    category: "mains",
    price: 680,
    rating: 4.9,
    reviewsCount: 295,
    spiceLevel: "Medium",
    isVeg: false,
    isChefSpecial: false,
    isPopular: true,
    prepTime: "25 mins",
    shortDescription: "Tandoori grilled chicken steeped in velvety sun-ripened tomato sauce, dried fenugreek, and cultured butter.",
    description: "Prepared in traditional 1950s Daryaganj fashion. Clay oven roasted bone-in chicken simmered gently in strained tomato reduction enriched with cashew milk, wild fenugreek, and dollops of cultured farm butter.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
    tags: ["North Indian", "Bestseller", "Classic"],
    nutrition: { calories: "510 kcal", protein: "36g", carbs: "16g" },
    ingredients: ["Roasted Chicken", "San Marzano Tomatoes", "Cashew Cream", "Kasuri Methi", "Cultured Butter", "Deggi Mirch", "Honey"],
    portionOptions: [
      { id: "regular", name: "Half Handi (4 pcs, Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Full Handi (8 pcs, Serves 3-4)", priceModifier: 490 }
    ],
    availableAddons: [
      { id: "garlic-naan", name: "Charred Garlic Naan (2 pcs)", price: 110 },
      { id: "extra-gravy", name: "Extra Butter Chicken Makhani Sauce", price: 150 }
    ],
    customizationOptions: [
      "Boneless Chicken Upgrade (+₹60)",
      "Sweet & Tangy Mild",
      "Spicy & Tangy Twist"
    ]
  },
  {
    id: "item-9",
    name: "Paneer Lababdar Shahi",
    category: "mains",
    price: 540,
    rating: 4.8,
    reviewsCount: 130,
    spiceLevel: "Medium",
    isVeg: true,
    isChefSpecial: false,
    isPopular: true,
    prepTime: "20 mins",
    shortDescription: "Soft malai paneer cubes simmered in spiced onion-tomato gravy loaded with grated cottage cheese.",
    description: "A rich, textured Awadhi gravy that balances the zest of coarsely chopped bell peppers, slow-cooked onions, and crushed paneer folded into aromatic spices.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
    tags: ["Vegetarian", "Rich Gravy"],
    nutrition: { calories: "420 kcal", protein: "22g", carbs: "19g" },
    ingredients: ["Malai Paneer", "Tomatoes", "Onions", "Grated Cottage Cheese", "Cashews", "Ginger", "Coriander Seeds"],
    portionOptions: [
      { id: "regular", name: "Clay Handi (Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Family Handi (Serves 3-4)", priceModifier: 380 }
    ],
    availableAddons: [
      { id: "laccha-paratha", name: "Crispy Layered Laccha Paratha (2 pcs)", price: 90 },
      { id: "boondi-raita", name: "Crisp Boondi Mint Raita", price: 70 }
    ],
    customizationOptions: [
      "Chef Signature Medium",
      "Mild & Sweet Cashew Finish",
      "Jain Preparation"
    ]
  },
  {
    id: "item-10",
    name: "Subz Handi Birbali",
    category: "mains",
    price: 480,
    rating: 4.7,
    reviewsCount: 76,
    spiceLevel: "Medium",
    isVeg: true,
    isChefSpecial: false,
    isPopular: false,
    prepTime: "20 mins",
    shortDescription: "Seasonal baby vegetables, florets, and water chestnuts tossed in almond-saffron yellow curry.",
    description: "Flavored with roasted spices and sweet caramelized onions, this vibrant vegetable handi brings together seasonal farm produce with an aristocratic nut-based gravy.",
    image: "https://images.unsplash.com/photo-1546833998-877b37c2e5c4?auto=format&fit=crop&w=800&q=80",
    tags: ["Vegetarian", "Seasonal", "Wholesome"],
    nutrition: { calories: "310 kcal", protein: "11g", carbs: "26g" },
    ingredients: ["Cauliflower", "Green Peas", "French Beans", "Carrots", "Water Chestnuts", "Almond Paste", "Saffron"],
    portionOptions: [
      { id: "regular", name: "Clay Handi (Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Grand Handi (Serves 3-4)", priceModifier: 320 }
    ],
    availableAddons: [
      { id: "missi-roti", name: "Gram Flour Missi Roti (2 pcs)", price: 80 }
    ],
    customizationOptions: [
      "Medium Spiced",
      "Low Oil Preparation",
      "Jain Preparation"
    ]
  },

  // --- BIRYANI & RICE ---
  {
    id: "item-11",
    name: "Awadhi Dum Murgh Biryani",
    category: "biryani",
    price: 680,
    rating: 4.9,
    reviewsCount: 275,
    spiceLevel: "Mild",
    isVeg: false,
    isChefSpecial: true,
    isPopular: true,
    prepTime: "30 mins",
    shortDescription: "Long grain aged Basmati and country chicken layered in dough-sealed clay pot with saffron and ittar.",
    description: "Cooked in true 'pukki' dum style. Aromatic aged basmati rice infused with pure Kashmir saffron, golden browned onions, and organic chicken steeped in yogurt marinade, sealed in clay pot.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
    tags: ["Dum Biryani", "Saffron", "Clay Pot"],
    nutrition: { calories: "620 kcal", protein: "36g", carbs: "65g" },
    ingredients: ["Aged Basmati Rice", "Tender Chicken", "Kashmir Saffron", "Birista (Fried Onions)", "Kewra Ittar", "Star Anise", "Desi Ghee"],
    portionOptions: [
      { id: "regular", name: "Single Matka (Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Royal Dastarkhwan Matka (Serves 3-4)", priceModifier: 520 }
    ],
    availableAddons: [
      { id: "burani-raita-b", name: "Smoked Garlic Burani Raita", price: 80 },
      { id: "mirchi-ka-salan", name: "Spicy Hyderabadi Mirchi Ka Salan", price: 90 },
      { id: "boiled-eggs", name: "Boiled Spiced Organic Eggs (2 pcs)", price: 60 }
    ],
    customizationOptions: [
      "Traditional Awadhi Fragrant & Mild",
      "Extra Browned Onions (Birista)",
      "Spicy Green Chilli Kick"
    ]
  },
  {
    id: "item-12",
    name: "Gosht Dum Biryani E-Khas",
    category: "biryani",
    price: 840,
    rating: 5.0,
    reviewsCount: 310,
    spiceLevel: "Medium",
    isVeg: false,
    isChefSpecial: true,
    isPopular: true,
    prepTime: "35 mins",
    shortDescription: "Tender goat meat cubes marinated for 24 hours, layered with aged basmati, rose water, and pure saffron.",
    description: "The crown jewel of Lucknowi feasts. Baby goat meat slow-cooked inside dough-sealed earthenware over coals so every grain of rice absorbs the deep juices of meat and ghee.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80",
    tags: ["Mutton", "Signature", "Dum Pukht"],
    nutrition: { calories: "690 kcal", protein: "44g", carbs: "62g" },
    ingredients: ["Tender Goat Meat", "Aged Basmati", "Kashmir Saffron", "Rose Water", "Mace", "Green Cardamom", "Bilona Ghee"],
    portionOptions: [
      { id: "regular", name: "Handi (Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Regal Handi (Serves 3-4)", priceModifier: 680 }
    ],
    availableAddons: [
      { id: "burani-raita-m", name: "Burani Garlic Raita", price: 80 },
      { id: "salan-extra", name: "Peanut & Sesame Salan Bowl", price: 90 }
    ],
    customizationOptions: [
      "Traditional Royal Flavor",
      "Extra Bone Marrow Infusion (+₹120)",
      "Spicy & Robust"
    ]
  },
  {
    id: "item-13",
    name: "Zaffrani Subz Dum Biryani",
    category: "biryani",
    price: 540,
    rating: 4.8,
    reviewsCount: 110,
    spiceLevel: "Mild",
    isVeg: true,
    isChefSpecial: false,
    isPopular: true,
    prepTime: "25 mins",
    shortDescription: "Layered royal basmati with saffron-tinged paneer cubes, garden florets, dried plums, and toasted cashews.",
    description: "A celebration of vegetarian royalty with tender malai paneer, French beans, baby potatoes, golden plums, and fragrant spices sealed under fragrant wheat dough.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
    tags: ["Vegetarian", "Dum Biryani", "Saffron"],
    nutrition: { calories: "480 kcal", protein: "16g", carbs: "68g" },
    ingredients: ["Aged Basmati", "Paneer Cubes", "Green Peas", "Cauliflower", "Cashews", "Dried Plums", "Kashmir Saffron"],
    portionOptions: [
      { id: "regular", name: "Matka (Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Feast Matka (Serves 3-4)", priceModifier: 420 }
    ],
    availableAddons: [
      { id: "cucumber-raita", name: "Chilled Cucumber Mint Raita", price: 70 },
      { id: "papad-basket", name: "Roasted Papad & Chutney Basket", price: 50 }
    ],
    customizationOptions: [
      "Aromatic Mild",
      "Jain Preparation",
      "Extra Roasted Nuts"
    ]
  },

  // --- INDIAN BREADS ---
  {
    id: "item-14",
    name: "Truffle & Roasted Garlic Kulcha",
    category: "breads",
    price: 210,
    rating: 4.9,
    reviewsCount: 160,
    spiceLevel: "Mild",
    isVeg: true,
    isChefSpecial: true,
    isPopular: true,
    prepTime: "10 mins",
    shortDescription: "Clay tandoor blistered leavened bread glazed with Italian truffle oil, roasted garlic, and kalonji.",
    description: "Pillow-soft artisanal flatbread slapped onto white-hot walls of clay tandoor, brushed instantly with cultured butter, black nigella seeds, and white truffle oil.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    tags: ["Tandoor", "Artisanal", "Bestseller"],
    nutrition: { calories: "260 kcal", protein: "6g", carbs: "34g" },
    ingredients: ["Organic Flour", "Truffle Oil", "Roasted Garlic", "Nigella Seeds (Kalonji)", "Cultured Butter"],
    portionOptions: [
      { id: "regular", name: "2 Fresh Tandoori Breads", priceModifier: 0 },
      { id: "large", name: "Basket of 4 Breads", priceModifier: 180 }
    ],
    availableAddons: [
      { id: "extra-truffle", name: "Extra Truffle Butter Glaze", price: 55 }
    ],
    customizationOptions: [
      "Crispy & Blistered",
      "Extra Soft & Fluffy",
      "No Garlic (Butter Only)"
    ]
  },
  {
    id: "item-15",
    name: "Awadhi Shahi Sheermaal",
    category: "breads",
    price: 190,
    rating: 4.8,
    reviewsCount: 120,
    spiceLevel: "Mild",
    isVeg: true,
    isChefSpecial: true,
    isPopular: false,
    prepTime: "12 mins",
    shortDescription: "Saffron-scented, milk-kneaded traditional flatbread brushed with ghee and rose water.",
    description: "The historical accompaniment to kebabs and nihari. Fluffy, mildly sweet, baked with warm milk, saffron, and cardamom.",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=800&q=80",
    tags: ["Heritage", "Awadhi", "Saffron"],
    nutrition: { calories: "280 kcal", protein: "7g", carbs: "38g" },
    ingredients: ["Flour", "Full Cream Milk", "Saffron", "Cardamom", "Desi Ghee", "Sugar"],
    portionOptions: [
      { id: "regular", name: "2 Warm Sheermaals", priceModifier: 0 },
      { id: "large", name: "4 Warm Sheermaals", priceModifier: 160 }
    ],
    availableAddons: [],
    customizationOptions: ["Standard Baked", "Light Ghee"]
  },
  {
    id: "item-16",
    name: "Multigrain Laccha Paratha",
    category: "breads",
    price: 140,
    rating: 4.7,
    reviewsCount: 88,
    spiceLevel: "Mild",
    isVeg: true,
    isChefSpecial: false,
    isPopular: false,
    prepTime: "8 mins",
    shortDescription: "Multi-layered whole wheat and barley flatbread rolled with clarified butter and fenugreek.",
    description: "Crispy, flaky spiral layers with crushed ajwain and kasuri methi baked to golden perfection in the clay oven.",
    image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80",
    tags: ["Whole Wheat", "Crispy"],
    nutrition: { calories: "220 kcal", protein: "5g", carbs: "28g" },
    ingredients: ["Whole Wheat", "Barley", "Ajwain", "Kasuri Methi", "Ghee"],
    portionOptions: [
      { id: "regular", name: "2 Parathas", priceModifier: 0 },
      { id: "large", name: "4 Parathas", priceModifier: 120 }
    ],
    availableAddons: [],
    customizationOptions: ["Well Done & Extra Crispy", "Soft Flaky"]
  },

  // --- CHINESE ---
  {
    id: "item-17",
    name: "Crispy Chilli Paneer Dry",
    category: "chinese",
    price: 460,
    rating: 4.8,
    reviewsCount: 140,
    spiceLevel: "Medium",
    isVeg: true,
    isChefSpecial: false,
    isPopular: true,
    prepTime: "18 mins",
    shortDescription: "Wok-tossed battered cottage cheese with crunchy bell peppers, garlic scallions, and dark soya reduction.",
    description: "Indo-Chinese street luxury. Crispy golden paneer cubes tossed in a fiery smoking wok with diced peppers, pungent garlic, green bird's eye chillies, and organic dark soy sauce.",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80",
    tags: ["Indo-Chinese", "Wok-Tossed", "Spicy"],
    nutrition: { calories: "360 kcal", protein: "18g", carbs: "22g" },
    ingredients: ["Paneer", "Bell Peppers", "Scallions", "Dark Soy", "Red Chilli Paste", "Garlic", "Spring Onions"],
    portionOptions: [
      { id: "regular", name: "Regular Wok (Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Platter Wok (Serves 3-4)", priceModifier: 320 }
    ],
    availableAddons: [
      { id: "fried-rice-side", name: "Mini Burnt Garlic Fried Rice", price: 110 },
      { id: "schezwan-dip", name: "Housemade Roasted Chilli Schezwan Dip", price: 45 }
    ],
    customizationOptions: [
      "Dry Appetizer Style",
      "Semi-Gravy Sauce",
      "Extra Spicy Schezwan",
      "Jain (No Onion / Garlic)"
    ]
  },
  {
    id: "item-18",
    name: "Chilli Garlic Chicken Hakka Noodles",
    category: "chinese",
    price: 490,
    rating: 4.9,
    reviewsCount: 185,
    spiceLevel: "Medium",
    isVeg: false,
    isChefSpecial: false,
    isPopular: true,
    prepTime: "16 mins",
    shortDescription: "Smoky wok-charred wheat noodles with shredded chicken, crunchy julienned vegetables, and toasted garlic.",
    description: "High-flame wok tossed noodles seasoned with white pepper, dark sesame oil, roasted shallots, and tender chicken strips with fresh cilantro garnish.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80",
    tags: ["Wok-Tossed", "Bestseller"],
    nutrition: { calories: "470 kcal", protein: "24g", carbs: "54g" },
    ingredients: ["Wheat Noodles", "Shredded Chicken", "Cabbage", "Carrots", "Toasted Garlic", "Sesame Oil", "Light Soy"],
    portionOptions: [
      { id: "regular", name: "Wok Bowl (Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Large Wok (Serves 3-4)", priceModifier: 340 }
    ],
    availableAddons: [
      { id: "chilli-oil", name: "Chilli Crisp Oil Dip", price: 40 },
      { id: "dimsum-pair", name: "Steamed Chicken Dimsums (3 pcs)", price: 120 }
    ],
    customizationOptions: [
      "Medium Spiced Garlic",
      "Fiery Red Chilli",
      "Low Oil High Veggies"
    ]
  },
  {
    id: "item-19",
    name: "Honey Chilli Crispy Lotus Stem",
    category: "chinese",
    price: 420,
    rating: 4.7,
    reviewsCount: 92,
    spiceLevel: "Mild",
    isVeg: true,
    isChefSpecial: true,
    isPopular: false,
    prepTime: "15 mins",
    shortDescription: "Crispy fried lotus root slices glazed with sweet mountain honey, toasted white sesame, and scallions.",
    description: "A crunchy delicacy featuring thinly sliced fresh lotus stem tossed in a wok glaze of sweet Kashmiri honey, soy, and dried crushed chillies.",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    tags: ["Vegetarian", "Crispy", "Honey-Glazed"],
    nutrition: { calories: "290 kcal", protein: "4g", carbs: "38g" },
    ingredients: ["Lotus Stem", "Honey", "Sesame Seeds", "Chilli Flakes", "Spring Onions", "Soy Sauce"],
    portionOptions: [
      { id: "regular", name: "Portion (Serves 1-2)", priceModifier: 0 },
      { id: "large", name: "Party Platter (Serves 3-4)", priceModifier: 290 }
    ],
    availableAddons: [],
    customizationOptions: ["Extra Crispy", "Sweet & Mild", "Spicy Honey Glaze"]
  },

  // --- DESSERTS ---
  {
    id: "item-20",
    name: "Kesari Shahi Tukda with Gold Leaf",
    category: "desserts",
    price: 360,
    rating: 4.9,
    reviewsCount: 195,
    spiceLevel: "Mild",
    isVeg: true,
    isChefSpecial: true,
    isPopular: true,
    prepTime: "12 mins",
    shortDescription: "Ghee-toasted brioche soaked in rabri, decorated with 24k edible gold leaf and Iranian pistachio slivers.",
    description: "An opulent Mughal dessert featuring double-fried artisanal brioche steeped in cardamom-infused syrup and blanketed in 8-hour reduced milk rabri with real edible silver and gold leaf.",
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80",
    tags: ["Royal Sweet", "Edible Gold", "Rabri", "Bestseller"],
    nutrition: { calories: "440 kcal", protein: "9g", carbs: "52g" },
    ingredients: ["Brioche", "Reduced Milk Rabri", "Kashmiri Saffron", "Cardamom", "24k Edible Gold", "Pistachios", "Almonds"],
    portionOptions: [
      { id: "regular", name: "2 Royal Brioche Slices", priceModifier: 0 },
      { id: "large", name: "4 Royal Slices Platter", priceModifier: 280 }
    ],
    availableAddons: [
      { id: "extra-rabri", name: "Warm Extra Kesar Rabri Cup", price: 90 },
      { id: "kulfi-scoop", name: "Shahi Pista Kulfi Scoop", price: 110 }
    ],
    customizationOptions: ["Served Warm (Recommended)", "Chilled Style", "Less Sweetness"]
  },
  {
    id: "item-21",
    name: "Zafrani Phirni in Clay Kasora",
    category: "desserts",
    price: 290,
    rating: 4.8,
    reviewsCount: 135,
    spiceLevel: "Mild",
    isVeg: true,
    isChefSpecial: false,
    isPopular: true,
    prepTime: "10 mins",
    shortDescription: "Slow-set ground rice pudding simmered with full cream milk, saffron strands, and crushed cardamoms in baked earthenware.",
    description: "Set in porous, unglazed terracotta cups which impart an earthy fragrance. Chilled to perfection and garnished with slivered almonds and sweet silver leaf.",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80",
    tags: ["Terracotta", "Chilled", "Traditional"],
    nutrition: { calories: "320 kcal", protein: "7g", carbs: "42g" },
    ingredients: ["Broken Basmati Rice", "Full Fat Milk", "Kashmir Saffron", "Green Cardamom", "Pistachio", "Chironji"],
    portionOptions: [
      { id: "regular", name: "Single Clay Kasora", priceModifier: 0 },
      { id: "large", name: "Pair of Clay Kasoras", priceModifier: 240 }
    ],
    availableAddons: [],
    customizationOptions: ["Standard Chilled", "Extra Pistachio Crumb"]
  },
  {
    id: "item-22",
    name: "Gulkand Gulab Jamun with Malai",
    category: "desserts",
    price: 310,
    rating: 4.9,
    reviewsCount: 160,
    spiceLevel: "Mild",
    isVeg: true,
    isChefSpecial: false,
    isPopular: true,
    prepTime: "10 mins",
    shortDescription: "Khoya dumplings stuffed with organic rose petal preserve, soaked in cardamom syrup and topped with rabri.",
    description: "Crafted from fresh buffalo milk mawa, gently fried in desi ghee, and filled with sweet fragrant Damask rose gulkand. Soft, spongy, and dripping with honeyed warmth.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    tags: ["Warm", "Khoya", "Classic"],
    nutrition: { calories: "380 kcal", protein: "8g", carbs: "48g" },
    ingredients: ["Mawa (Khoya)", "Chhena", "Rose Gulkand", "Saffron Sugar Syrup", "Cardamom", "Desi Ghee"],
    portionOptions: [
      { id: "regular", name: "2 Large Warm Jamuns", priceModifier: 0 },
      { id: "large", name: "4 Large Warm Jamuns", priceModifier: 240 }
    ],
    availableAddons: [
      { id: "rabri-shot", name: "Pot of Sweet Thick Rabri", price: 80 }
    ],
    customizationOptions: ["Served Warm", "Room Temperature"]
  },

  // --- BEVERAGES ---
  {
    id: "item-23",
    name: "Gulab-E-Noor Sherbet",
    category: "beverages",
    price: 240,
    rating: 4.8,
    reviewsCount: 74,
    spiceLevel: "Mild",
    isVeg: true,
    isChefSpecial: false,
    isPopular: true,
    prepTime: "5 mins",
    shortDescription: "Chilled Damask rose infusion with chia pearls, holy basil, and sweet lime splash.",
    description: "Rejuvenating Mughal summer elixir made from organic Kannauj rose petals, steeped overnight with soothing rock sugar, fresh mint, and sabja seeds.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    tags: ["Heritage Drink", "Organic", "Refreshing"],
    nutrition: { calories: "120 kcal", protein: "1g", carbs: "28g" },
    ingredients: ["Damask Rose Petals", "Basil Seeds (Sabja)", "Mint", "Lime", "Rock Sugar"],
    portionOptions: [
      { id: "regular", name: "Tall Crystal Glass (350ml)", priceModifier: 0 },
      { id: "large", name: "Royal Carafe (750ml, Serves 2-3)", priceModifier: 190 }
    ],
    availableAddons: [],
    customizationOptions: ["Chilled with Ice", "No Added Ice", "Low Sugar"]
  },
  {
    id: "item-24",
    name: "Kesari Badam Thandai",
    category: "beverages",
    price: 290,
    rating: 4.9,
    reviewsCount: 112,
    spiceLevel: "Mild",
    isVeg: true,
    isChefSpecial: true,
    isPopular: true,
    prepTime: "8 mins",
    shortDescription: "Hand-pounded almond milk spiced with fennel seeds, black pepper, melon seeds, and saffron.",
    description: "An ancient Ayurvedic tonic and celebratory beverage crafted with stone-ground Californian almonds, poppy seeds, green cardamom, fennel, and saffron strands.",
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80",
    tags: ["Ayurvedic", "Almond", "Saffron"],
    nutrition: { calories: "240 kcal", protein: "7g", carbs: "22g" },
    ingredients: ["Almonds", "Poppy Seeds", "Fennel Seeds", "Melon Seeds", "Black Peppercorns", "Kashmir Saffron", "Full Cream Milk"],
    portionOptions: [
      { id: "regular", name: "Brass Goblet (350ml)", priceModifier: 0 },
      { id: "large", name: "Royal Pitcher (750ml)", priceModifier: 240 }
    ],
    availableAddons: [],
    customizationOptions: ["Classic Chilled", "Extra Saffron Strands"]
  },
  {
    id: "item-25",
    name: "Shahi Kulhad Masala Chai",
    category: "beverages",
    price: 180,
    rating: 4.8,
    reviewsCount: 240,
    spiceLevel: "Mild",
    isVeg: true,
    isChefSpecial: false,
    isPopular: true,
    prepTime: "10 mins",
    shortDescription: "Assam golden-tip tea brewed with crushed ginger, green cardamom, and cinnamon, served in baked terracotta kulhad.",
    description: "Boiled vigorously with full-cream milk, fragrant whole spices, and caramelized jaggery. The clay cup lends a distinct earthy aroma reminiscent of monsoon rain on soil.",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
    tags: ["Kulhad", "Clay Pot", "Comfort"],
    nutrition: { calories: "140 kcal", protein: "4g", carbs: "18g" },
    ingredients: ["Assam CTC & Orthodox Tea", "Ginger", "Cardamom", "Cinnamon", "Buffalo Milk", "Jaggery"],
    portionOptions: [
      { id: "regular", name: "Single Kulhad (200ml)", priceModifier: 0 },
      { id: "large", name: "Tea Pot & 2 Kulhads (450ml)", priceModifier: 140 }
    ],
    availableAddons: [],
    customizationOptions: ["Strong (Kadak)", "Cardamom Dominant", "Jaggery (Gud) Sweetened", "Sugar Free"]
  }
];

export const EXPERIENCE_HIGHLIGHTS = [
  {
    title: "Slow Fire & Charcoal",
    subtitle: "Sigri & Clay Tandoor",
    description: "Every curry and kebab respects traditional time-tested slow cooking in seasoned copper and clay handis.",
    icon: "Flame"
  },
  {
    title: "Hand-Pounded Spices",
    subtitle: "Stone Ground Daily",
    description: "No commercial spice blends. We import organic spices from Malabar and Kashmir, pulverized daily in stone mortars.",
    icon: "Sparkles"
  },
  {
    title: "Curated Royal Dining",
    subtitle: "Bespoke Hospitality",
    description: "Courtyard seating, live sitar evenings, and handcrafted bell-metal tableware fit for kings and queens.",
    icon: "Crown"
  },
  {
    title: "Pure Heritage Ghee",
    subtitle: "A2 Organic Cultured",
    description: "All dishes are prepared with authentic Bilona churned grass-fed desi ghee for deep therapeutic aroma.",
    icon: "Heart"
  }
];

export const REVIEWS = [
  {
    id: 1,
    name: "Vikramaditya Roy",
    role: "Culinary Critic & Food Historian",
    rating: 5,
    comment: "Khao Piyo Maje Karo is not just a meal; it is an aristocratic pilgrimage. The Nalli Nihari and Galouti Kebabs capture the long-lost elegance of Nawabi dining rooms. Impeccable warmth.",
    date: "November 2026",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 2,
    name: "Meera Singhania",
    role: "Lifestyle Columnist",
    rating: 5,
    comment: "The ambiance alone transports you into a serene 19th-century royal haveli. Saffron aromas, warm ivory interiors, and Dal Makhani that you will daydream about for weeks.",
    date: "October 2026",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 3,
    name: "Chef Rajeshwar Sen",
    role: "Master Gastronome",
    rating: 5,
    comment: "Rarely does a restaurant strike such an authentic balance between slow heritage recipes and contemporary hospitality. Simply benchmark standard.",
    date: "November 2026",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
  }
];

export const CHEFS = [
  {
    name: "Ustad Farooq Qureshi",
    title: "Grand Master of Awadhi Handi",
    bio: "4th generation culinary craftsman preserving 200-year-old royal family recipes from the heart of Lucknow.",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Chef Ananya Joshi",
    title: "Head of Patisserie & Desserts",
    bio: "Reinventing classic Indian confections with modern artisanal techniques and saffron-infused delicacies.",
    image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=600&q=80"
  }
];

export const AMBIANCE_GALLERY = [
  {
    title: "The Saffron Courtyard",
    category: "Al Fresco Dining",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "The Royal Diwan",
    category: "Private Dining Suite",
    image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "The Brass & Flame Kitchen",
    category: "Open Tandoor Hearth",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "The Ittar Lounge",
    category: "Cocktails & Sherbets",
    image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80"
  }
];
