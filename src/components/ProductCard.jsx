import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Heart, Eye, ShoppingBag, Star, Check } from 'lucide-react';

export const ProductCard = ({ product }) => {
  const { 
    addToCart, 
    wishlist, 
    toggleWishlist, 
    setQuickViewProduct,
    formatPrice 
  } = useShop();

  const [selectedColor, setSelectedColor] = useState(
    product.colors && product.colors.length > 0 ? product.colors[0].name : ''
  );

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div 
      style={{
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-xl)', /* 20px */
        padding: '16px',
        boxShadow: 'var(--shadow-level-2)',
        border: '1px solid rgba(199, 196, 216, 0.35)',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        height: '100%'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-level-2-hover)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-level-2)';
      }}
    >
      
      {/* Top Image Container with Inner Stroke */}
      <div style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '1',
        borderRadius: 'var(--radius-lg)', /* 16px */
        overflow: 'hidden',
        backgroundColor: 'var(--sn-surface-container-low)',
        border: '1px solid rgba(0, 0, 0, 0.06)' /* 1px inner stroke spec */
      }}>
        
        <img 
          src={product.image} 
          alt={product.name} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transition: 'transform 0.5s ease'
          }}
        />

        {/* Badges Overlay */}
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px'
        }}>
          {product.discount > 0 && (
            <span className="badge badge-discount">
              -{product.discount}%
            </span>
          )}
          {product.badge && (
            <span className="badge badge-new">
              {product.badge}
            </span>
          )}
        </div>

        {/* Action Buttons Overlay (Wishlist + Quick View) */}
        <div style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <button
            onClick={() => toggleWishlist(product.id)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(4px)',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isWishlisted ? 'var(--sn-tertiary)' : 'var(--sn-on-surface-variant)',
              cursor: 'pointer',
              boxShadow: 'var(--shadow-level-1)',
              transition: 'all 0.2s ease'
            }}
            title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <Heart size={18} fill={isWishlisted ? 'var(--sn-tertiary)' : 'none'} />
          </button>

          <button
            onClick={() => setQuickViewProduct(product)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(4px)',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--sn-on-surface-variant)',
              cursor: 'pointer',
              boxShadow: 'var(--shadow-level-1)',
              transition: 'all 0.2s ease'
            }}
            title="Quick View Details"
          >
            <Eye size={18} />
          </button>
        </div>

        {/* Stock status indicator chip */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px'
        }}>
          <span className="badge badge-stock">
            • In Stock ({product.stockCount})
          </span>
        </div>

      </div>

      {/* Product Information Body */}
      <div style={{
        paddingTop: '16px',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        justifyContent: 'space-between'
      }}>
        
        <div>
          {/* Category & Ratings */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--sn-outline)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              {product.category}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Star size={14} fill="#f59e0b" stroke="none" />
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--sn-on-surface)' }}>{product.rating}</span>
              <span style={{ fontSize: '11px', color: 'var(--sn-outline)' }}>({product.reviewCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 
            className="headline-sm" 
            style={{ 
              fontSize: '17px', 
              lineHeight: '24px', 
              color: 'var(--sn-on-surface)',
              marginBottom: '10px',
              cursor: 'pointer'
            }}
            onClick={() => setQuickViewProduct(product)}
          >
            {product.name}
          </h3>

          {/* Color Swatch Selectors */}
          {product.colors && product.colors.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <span style={{ fontSize: '11px', color: 'var(--sn-outline)', fontWeight: 600 }}>Color:</span>
              <div style={{ display: 'flex', gap: '6px' }}>
                {product.colors.map(colorObj => (
                  <button
                    key={colorObj.name}
                    onClick={() => setSelectedColor(colorObj.name)}
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      backgroundColor: colorObj.hex,
                      border: selectedColor === colorObj.name ? '2px solid var(--sn-primary)' : '1px solid var(--sn-outline-variant)',
                      padding: 0,
                      cursor: 'pointer',
                      boxShadow: selectedColor === colorObj.name ? '0 0 0 2px rgba(53, 37, 205, 0.2)' : 'none'
                    }}
                    title={colorObj.name}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Price & Add to Cart Action */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '12px',
          borderTop: '1px solid var(--sn-surface-container)'
        }}>
          <div>
            {product.originalPrice && (
              <div style={{ fontSize: '12px', textDecoration: 'line-through', color: 'var(--sn-outline)' }}>
                {formatPrice(product.originalPrice)}
              </div>
            )}
            <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--sn-primary)', lineHeight: 1.2 }}>
              {formatPrice(product.price)}
            </div>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => addToCart(product, selectedColor, 1)}
            style={{ padding: '10px 16px', gap: '6px' }}
          >
            <ShoppingBag size={16} />
            <span>Add</span>
          </button>
        </div>

      </div>

    </div>
  );
};
