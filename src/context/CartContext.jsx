import React, { createContext, useContext, useReducer, useState, useEffect } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItemIndex = state.findIndex(item => item.id === action.payload.id);
      if (existingItemIndex > -1) {
        const newState = [...state];
        newState[existingItemIndex] = {
          ...newState[existingItemIndex],
          quantity: newState[existingItemIndex].quantity + 1
        };
        return newState;
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }
    case 'REMOVE_ITEM':
      return state.filter(item => item.id !== action.payload);

    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return state.filter(item => item.id !== id);
      }
      return state.map(item =>
        item.id === id ? { ...item, quantity } : item
      );
    }
    case 'CLEAR_CART':
      return [];

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);
  
  // Local Database States
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('vanguard_users');
    return saved ? JSON.parse(saved) : [
      { email: 'admin@goldstags.com', password: 'password123' } // seed user
    ];
  });
  
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('vanguard_orders');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [currentUser, setCurrentUser] = useState(() => {
    const active = localStorage.getItem('vanguard_session');
    if (active) {
      const savedUsers = localStorage.getItem('vanguard_users');
      const parsedUsers = savedUsers ? JSON.parse(savedUsers) : [];
      const userObj = parsedUsers.find(u => u.email === active) || { email: active };
      return userObj;
    }
    return null;
  });

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('vanguard_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('vanguard_orders', JSON.stringify(orders));
  }, [orders]);

  // Cart Operations
  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const removeItem = (id) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const updateQuantity = (id, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  // Auth Operations
  const loginUser = (email, password) => {
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      throw new Error('Email address not registered');
    }
    if (user.password !== password) {
      throw new Error('Incorrect password credentials');
    }
    setCurrentUser(user);
    localStorage.setItem('vanguard_session', user.email);
    return user;
  };

  const registerUser = (email, password) => {
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      throw new Error('Email address already registered');
    }
    const newUser = { email, password };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    localStorage.setItem('vanguard_session', newUser.email);
    return newUser;
  };

  const logoutUser = () => {
    setCurrentUser(null);
    localStorage.removeItem('vanguard_session');
  };

  const resetPassword = (email, newPassword) => {
    const userIndex = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
    if (userIndex === -1) {
      throw new Error('Email not found');
    }
    const updatedUsers = [...users];
    updatedUsers[userIndex] = { ...updatedUsers[userIndex], password: newPassword };
    setUsers(updatedUsers);
  };

  const updateUserProfile = (updatedData) => {
    if (!currentUser) return;
    const userIndex = users.findIndex(u => u.email.toLowerCase() === currentUser.email.toLowerCase());
    if (userIndex === -1) return;
    
    const updatedUsers = [...users];
    const updatedUser = { ...updatedUsers[userIndex], ...updatedData };
    updatedUsers[userIndex] = updatedUser;
    
    setUsers(updatedUsers);
    setCurrentUser(updatedUser);
  };

  // Order Operations
  const recordOrder = (shippingInfo, paymentInfo, cartItems, subtotal) => {
    const newOrder = {
      id: `VG-${Math.floor(100000 + Math.random() * 900000)}`,
      userEmail: currentUser ? currentUser.email : 'guest@goldstags.com',
      items: cartItems,
      total: subtotal,
      shipping: shippingInfo,
      payment: paymentInfo,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: 'Curation' // Curation, Shipped, Delivered
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const getUserOrders = () => {
    if (!currentUser) return [];
    return orders.filter(o => o.userEmail.toLowerCase() === currentUser.email.toLowerCase());
  };

  // Helper values
  const cartTotalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeItem,
      updateQuantity,
      clearCart,
      cartTotalItems,
      cartSubtotal,
      // Database & Auth
      currentUser,
      users,
      orders,
      loginUser,
      registerUser,
      logoutUser,
      resetPassword,
      updateUserProfile,
      recordOrder,
      getUserOrders
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
