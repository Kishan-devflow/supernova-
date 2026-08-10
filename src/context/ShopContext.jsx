import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS, CURRENCIES } from '../data/products';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [products] = useState(PRODUCTS);
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('shopnova_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('shopnova_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [currency, setCurrency] = useState('INR');

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Local storage synchronization
  useEffect(() => {
    localStorage.setItem('shopnova_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('shopnova_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Toast Notification helper
  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Cart operations
  const addToCart = (product, color = null, quantity = 1) => {
    const selectedColor = color || (product.colors && product.colors[0]?.name) || 'Standard';
    
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(
        item => item.id === product.id && item.selectedColor === selectedColor
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { ...product, selectedColor, quantity }];
      }
    });

    addToast(`Added "${product.name}" to your cart!`, 'success');
  };

  const updateCartQuantity = (productId, selectedColor, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId, selectedColor);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.id === productId && item.selectedColor === selectedColor
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const removeFromCart = (productId, selectedColor) => {
    const item = cart.find(i => i.id === productId && i.selectedColor === selectedColor);
    setCart(prev => prev.filter(i => !(i.id === productId && i.selectedColor === selectedColor)));
    if (item) {
      addToast(`Removed "${item.name}" from cart`, 'info');
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const toggleWishlist = (productId) => {
    const product = products.find(p => p.id === productId);
    if (wishlist.includes(productId)) {
      setWishlist(prev => prev.filter(id => id !== productId));
      if (product) addToast(`Removed "${product.name}" from wishlist`, 'info');
    } else {
      setWishlist(prev => [...prev, productId]);
      if (product) addToast(`Saved "${product.name}" to wishlist!`, 'success');
    }
  };

  // Price formatting helper
  const formatPrice = (priceInUSD) => {
    const curr = CURRENCIES[currency] || CURRENCIES.USD;
    const converted = priceInUSD * curr.rate;
    return `${curr.symbol}${converted.toFixed(2)}`;
  };

  // Cart total calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const freeShippingThreshold = 150;
  const freeShippingProgress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  return (
    <ShopContext.Provider
      value={{
        products,
        cart,
        wishlist,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        currency,
        setCurrency,
        quickViewProduct,
        setQuickViewProduct,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        toasts,
        addToast,
        removeToast,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        formatPrice,
        cartSubtotal,
        cartItemCount,
        freeShippingThreshold,
        freeShippingProgress
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);
