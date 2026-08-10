import React from 'react';
import { useShop } from '../context/ShopContext';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';

export const WishlistDrawer = () => {
  const { 
    wishlist, 
    isWishlistOpen, 
    setIsWishlistOpen, 
    products, 
    toggleWishlist, 
    addToCart, 
    formatPrice 
  } = useShop();

  if (!isWishlistOpen) return null;

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="modal-overlay" onClick={() => setIsWishlistOpen(false)}>
      <div className="slide-drawer" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--sn-outline-variant)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'var(--sn-surface-container-lowest)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Heart size={20} style={{ color: 'var(--sn-tertiary)' }} />
            <h2 className="headline-sm" style={{ color: 'var(--sn-on-surface)' }}>Saved Wishlist</h2>
            <span className="badge badge-discount">{wishlist.length} saved</span>
          </div>

          <button onClick={() => setIsWishlistOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--sn-outline)' }}>
            <X size={20} />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
          {wishlistedProducts.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {wishlistedProducts.map(product => (
                <div 
                  key={product.id}
                  style={{
                    display: 'flex',
                    gap: '14px',
                    paddingBottom: '16px',
                    borderBottom: '1px solid var(--sn-surface-container-high)',
                    alignItems: 'center'
                  }}
                >
                  <img 
                    src={product.image} 
                    alt={product.name}
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: 'var(--radius-md)',
                      objectFit: 'cover',
                      border: '1px solid var(--sn-outline-variant)'
                    }}
                  />

                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sn-on-surface)', marginBottom: '2px' }}>
                      {product.name}
                    </h4>

                    <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--sn-primary)', marginBottom: '8px' }}>
                      {formatPrice(product.price)}
                    </div>

                    <button
                      className="btn btn-secondary"
                      onClick={() => {
                        addToCart(product);
                        toggleWishlist(product.id);
                      }}
                      style={{ padding: '6px 12px', fontSize: '12px', gap: '6px' }}
                    >
                      <ShoppingBag size={14} />
                      <span>Move to Cart</span>
                    </button>
                  </div>

                  <button
                    onClick={() => toggleWishlist(product.id)}
                    style={{ background: 'none', border: 'none', color: 'var(--sn-outline)', cursor: 'pointer', padding: '4px' }}
                    title="Remove from wishlist"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '48px 16px' }}>
              <Heart size={48} style={{ color: 'var(--sn-outline-variant)', marginBottom: '16px' }} />
              <h3 className="headline-sm" style={{ color: 'var(--sn-on-surface)', marginBottom: '8px' }}>No items in wishlist</h3>
              <p className="body-sm" style={{ color: 'var(--sn-outline)', marginBottom: '20px' }}>
                Click the heart icon on any product to save items for later.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
