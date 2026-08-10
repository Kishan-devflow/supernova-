import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { X, Star, ShoppingBag, Heart, ShieldCheck, Truck, Plus, Minus, Check } from 'lucide-react';

export const QuickViewModal = () => {
  const { 
    quickViewProduct, 
    setQuickViewProduct, 
    addToCart, 
    wishlist, 
    toggleWishlist,
    formatPrice 
  } = useShop();

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const [selectedColor, setSelectedColor] = useState(
    product.colors && product.colors.length > 0 ? product.colors[0].name : ''
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');

  const isWishlisted = wishlist.includes(product.id);

  const handleClose = () => {
    setQuickViewProduct(null);
    setQuantity(1);
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div 
        className="modal-card" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '840px', padding: '0', overflow: 'hidden' }}
      >
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            zIndex: 10,
            width: '36px',
            height: '36px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            border: '1px solid var(--sn-outline-variant)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--sn-on-surface)',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)' }}>
          
          {/* Left Column: High-Res Image Preview */}
          <div style={{
            gridColumn: 'span 5',
            backgroundColor: 'var(--sn-surface-container-low)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            borderRight: '1px solid var(--sn-outline-variant)'
          }}>
            <div style={{
              width: '100%',
              aspectRatio: '1',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-level-2)'
            }}>
              <img 
                src={product.image} 
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
              <span className="badge badge-stock">• In Stock ({product.stockCount} left)</span>
              <span className="badge badge-new">{product.category}</span>
            </div>
          </div>

          {/* Right Column: Product Detail & Specs */}
          <div style={{ gridColumn: 'span 7', padding: '32px 28px', display: 'flex', flexDirection: 'column' }}>
            
            {/* Title & Rating */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <div style={{ display: 'flex' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="#f59e0b" stroke="none" />
                  ))}
                </div>
                <span style={{ fontSize: '13px', fontWeight: 700 }}>{product.rating}</span>
                <span style={{ fontSize: '12px', color: 'var(--sn-outline)' }}>({product.reviewCount} customer reviews)</span>
              </div>

              <h2 className="headline-md" style={{ color: 'var(--sn-on-surface)', marginBottom: '8px' }}>
                {product.name}
              </h2>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                <span style={{ fontSize: '26px', fontWeight: 800, color: 'var(--sn-primary)' }}>
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span style={{ fontSize: '16px', textDecoration: 'line-through', color: 'var(--sn-outline)' }}>
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.discount > 0 && (
                  <span className="badge badge-discount">SAVE {product.discount}%</span>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="body-sm" style={{ color: 'var(--sn-on-surface-variant)', marginBottom: '20px' }}>
              {product.description}
            </p>

            {/* Color Swatch Selection */}
            {product.colors && product.colors.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--sn-on-surface)', marginBottom: '8px' }}>
                  Select Color: <span style={{ fontWeight: 600, color: 'var(--sn-primary)' }}>{selectedColor}</span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {product.colors.map(colorObj => (
                    <button
                      key={colorObj.name}
                      onClick={() => setSelectedColor(colorObj.name)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-full)',
                        border: selectedColor === colorObj.name ? '2px solid var(--sn-primary)' : '1px solid var(--sn-outline-variant)',
                        backgroundColor: selectedColor === colorObj.name ? 'var(--sn-surface-container)' : '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: 600
                      }}
                    >
                      <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: colorObj.hex }} />
                      <span>{colorObj.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Stepper & Add to Cart Action */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', alignItems: 'center' }}>
              
              {/* Stepper */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                border: '1px solid var(--sn-outline-variant)',
                borderRadius: 'var(--radius-md)',
                height: '46px',
                padding: '0 4px',
                backgroundColor: 'var(--sn-surface-container-lowest)'
              }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ width: '32px', height: '32px', border: 'none', background: 'none', cursor: 'pointer' }}
                >
                  <Minus size={16} />
                </button>
                <span style={{ width: '36px', textAlign: 'center', fontWeight: 700, fontSize: '14px' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ width: '32px', height: '32px', border: 'none', background: 'none', cursor: 'pointer' }}
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                className="btn btn-primary"
                onClick={() => {
                  addToCart(product, selectedColor, quantity);
                  handleClose();
                }}
                style={{ flex: 1, height: '46px', gap: '8px', fontSize: '15px' }}
              >
                <ShoppingBag size={18} />
                <span>Add to Cart ({formatPrice(product.price * quantity)})</span>
              </button>

              {/* Wishlist Button */}
              <button
                className="btn-icon"
                onClick={() => toggleWishlist(product.id)}
                style={{ height: '46px', width: '46px', display: 'grid', placeItems: 'center' }}
              >
                <Heart size={20} fill={isWishlisted ? 'var(--sn-tertiary)' : 'none'} color={isWishlisted ? 'var(--sn-tertiary)' : 'currentColor'} />
              </button>
            </div>

            {/* Specs Grid */}
            {product.specs && (
              <div style={{ 
                backgroundColor: 'var(--sn-surface-container-low)', 
                borderRadius: 'var(--radius-md)', 
                padding: '12px 16px',
                border: '1px solid var(--sn-outline-variant)'
              }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--sn-on-surface)', textTransform: 'uppercase', marginBottom: '8px' }}>
                  Key Hardware Specifications
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px' }}>
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key}>
                      <span style={{ color: 'var(--sn-outline)', fontWeight: 600 }}>{key}: </span>
                      <span style={{ color: 'var(--sn-on-surface)', fontWeight: 700 }}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
