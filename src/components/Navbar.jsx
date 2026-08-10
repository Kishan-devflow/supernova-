import React, { useRef, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Sparkles, 
  Globe, 
  User, 
  X,
  SlidersHorizontal
} from 'lucide-react';
import { CURRENCIES } from '../data/products';

export const Navbar = () => {
  const { 
    cartItemCount, 
    cartSubtotal,
    wishlist, 
    searchQuery, 
    setSearchQuery, 
    setIsCartOpen, 
    setIsWishlistOpen,
    currency,
    setCurrency,
    formatPrice
  } = useShop();

  const searchInputRef = useRef(null);

  // Global hotkey to focus search on '/'
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky-navbar">
      <div className="container" style={{ height: '76px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
        
        {/* Brand Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, var(--sn-primary) 0%, var(--sn-primary-container) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            boxShadow: 'var(--shadow-level-2)'
          }}>
            <Sparkles size={22} />
          </div>
          <div>
            <span style={{ 
              fontFamily: 'var(--font-heading)', 
              fontSize: '22px', 
              fontWeight: 800, 
              color: 'var(--sn-on-surface)',
              letterSpacing: '-0.02em'
            }}>
              Shop<span style={{ color: 'var(--sn-primary)' }}>Nova</span>
            </span>
            <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--sn-secondary)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '-4px' }}>
              Premium Studio
            </div>
          </div>
        </a>

        {/* Live Search Bar */}
        <div className="search-bar">
          <Search 
            size={18} 
            className="search-icon"
          />
          <input
            ref={searchInputRef}
            type="text"
            className="input-field search-input"
            placeholder="Search kitchen, bedroom, audio & more..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery ? (
            <button
              className="search-clear"
              onClick={() => setSearchQuery('')}
            >
              <X size={16} />
            </button>
          ) : (
            <kbd className="search-hotkey">/</kbd>
          )}
        </div>

        {/* Right Actions (Currency, Wishlist, Cart, Profile) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
          {/* Currency Switcher */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Globe size={16} style={{ position: 'absolute', left: '10px', color: 'var(--sn-outline)', pointerEvents: 'none' }} />
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              style={{
                padding: '8px 12px 8px 30px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--sn-outline-variant)',
                backgroundColor: 'var(--sn-surface-container-lowest)',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--sn-on-surface)',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              {Object.keys(CURRENCIES).map(currKey => (
                <option key={currKey} value={currKey}>
                  {currKey} ({CURRENCIES[currKey].symbol})
                </option>
              ))}
            </select>
          </div>

          {/* Wishlist Trigger */}
          <button 
            className="btn-icon"
            onClick={() => setIsWishlistOpen(true)}
            title="View Wishlist"
            style={{ position: 'relative' }}
          >
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span className="badge" style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                backgroundColor: 'var(--sn-tertiary-container)',
                color: '#ffffff',
                padding: '2px 6px',
                fontSize: '10px'
              }}>
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <button 
            className="btn btn-primary"
            onClick={() => setIsCartOpen(true)}
            style={{ height: '44px', gap: '10px' }}
          >
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <ShoppingBag size={18} />
              {cartItemCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-10px',
                  background: 'var(--sn-secondary-container)',
                  color: 'var(--sn-on-secondary-container)',
                  borderRadius: 'var(--radius-full)',
                  padding: '2px 6px',
                  fontSize: '10px',
                  fontWeight: 800,
                  lineHeight: 1
                }}>
                  {cartItemCount}
                </span>
              )}
            </div>
            <span className="label-md" style={{ color: '#ffffff' }}>Cart</span>
            {cartSubtotal > 0 && (
              <span style={{
                paddingLeft: '8px',
                borderLeft: '1px solid rgba(255, 255, 255, 0.3)',
                fontSize: '13px',
                fontWeight: 700
              }}>
                {formatPrice(cartSubtotal)}
              </span>
            )}
          </button>

        </div>

      </div>
    </header>
  );
};
