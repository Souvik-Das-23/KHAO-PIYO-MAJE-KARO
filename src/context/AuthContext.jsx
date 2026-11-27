import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const DEMO_CREDENTIALS = {
  customer: {
    email: 'guest@royaldining.com',
    password: 'RoyalFeast2026',
    name: 'Maharaja Vikramaditya',
    role: 'customer',
    phone: '+91 98111 22334',
    loyaltyPoints: 520,
    dietaryPreference: 'all'
  },
  admin: {
    email: 'admin@khaopiyo.com',
    password: 'RoyalAdmin2026',
    name: 'Ustad Farooq Qureshi',
    role: 'admin',
    phone: '+91 99999 88888',
    roleTitle: 'Executive Head & Master Sommelier'
  }
};

const INITIAL_USERS = [
  { ...DEMO_CREDENTIALS.customer, id: 'user-cust-1' },
  { ...DEMO_CREDENTIALS.admin, id: 'user-admin-1' }
];

export const AuthProvider = ({ children }) => {
  // Registered mock accounts in localStorage
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_registered_users');
      return saved ? JSON.parse(saved) : INITIAL_USERS;
    } catch (e) {
      return INITIAL_USERS;
    }
  });

  // Current active session
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_user');
      return saved ? JSON.parse(saved) : { ...DEMO_CREDENTIALS.customer, id: 'user-cust-1', isAuthenticated: true };
    } catch (e) {
      return null;
    }
  });

  // Favorite dishes list (dish IDs)
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_favorites');
      return saved ? JSON.parse(saved) : ['item-1', 'item-6', 'item-7'];
    } catch (e) {
      return ['item-1', 'item-6', 'item-7'];
    }
  });

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('kpmk_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('kpmk_user');
      }
    } catch (e) {
      console.error(e);
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_registered_users', JSON.stringify(registeredUsers));
    } catch (e) {
      console.error(e);
    }
  }, [registeredUsers]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  /**
   * Validates credentials against registered users.
   */
  const login = ({ email, password, requiredRole = null }) => {
    const cleanEmail = email.trim().toLowerCase();
    const user = registeredUsers.find(
      u => u.email.toLowerCase() === cleanEmail && u.password === password
    );

    if (!user) {
      return {
        success: false,
        error: 'Invalid email address or royal access passcode. Please check your credentials.'
      };
    }

    if (requiredRole && user.role !== requiredRole) {
      return {
        success: false,
        error: `Access Denied: This portal requires ${requiredRole.toUpperCase()} credentials.`
      };
    }

    const sessionUser = { ...user, isAuthenticated: true };
    setCurrentUser(sessionUser);
    return { success: true, user: sessionUser };
  };

  /**
   * Registers a new customer account.
   */
  const register = ({ name, email, phone, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const existing = registeredUsers.find(u => u.email.toLowerCase() === cleanEmail);

    if (existing) {
      return {
        success: false,
        error: 'An account with this royal email is already registered. Please sign in instead.'
      };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      phone: phone.startsWith('+91') ? phone : `+91 ${phone.trim()}`,
      password,
      role: 'customer',
      loyaltyPoints: 100, // Welcome gift
      dietaryPreference: 'all',
      isAuthenticated: true
    };

    setRegisteredUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  /**
   * Logs out current user.
   */
  const logout = () => {
    setCurrentUser(null);
  };

  /**
   * Profile update
   */
  const updateProfile = (updatedFields) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updatedFields };
    setCurrentUser(updated);

    setRegisteredUsers(prev =>
      prev.map(u => (u.id === currentUser.id ? { ...u, ...updatedFields } : u))
    );

    return { success: true, user: updated };
  };

  /**
   * Toggle dish favorite
   */
  const toggleFavorite = (dishId) => {
    setFavorites(prev => {
      if (prev.includes(dishId)) {
        return prev.filter(id => id !== dishId);
      } else {
        return [...prev, dishId];
      }
    });
  };

  const isFavorite = (dishId) => favorites.includes(dishId);

  /**
   * Fast Demo role switchers
   */
  const loginAsCustomer = () => {
    const user = { ...DEMO_CREDENTIALS.customer, id: 'user-cust-1', isAuthenticated: true };
    setCurrentUser(user);
    return user;
  };

  const loginAsAdmin = () => {
    const admin = { ...DEMO_CREDENTIALS.admin, id: 'user-admin-1', isAuthenticated: true };
    setCurrentUser(admin);
    return admin;
  };

  const switchRole = (role) => {
    if (role === 'admin') {
      loginAsAdmin();
    } else {
      loginAsCustomer();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser?.isAuthenticated,
        isAdmin: currentUser?.role === 'admin',
        isCustomer: currentUser?.role === 'customer',
        favorites,
        toggleFavorite,
        isFavorite,
        login,
        register,
        logout,
        updateProfile,
        loginAsCustomer,
        loginAsAdmin,
        switchRole,
        demoCredentials: DEMO_CREDENTIALS
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
