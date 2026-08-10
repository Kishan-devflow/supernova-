import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { X, Trash2, ShoppingBag, Plus, Minus, ArrowRight, Tag, Truck, Check } from 'lucide-react';

export const CartDrawer = () => {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    updateCartQuantity, 
    removeFromCart, 
    cartSubtotal, 
    freeShippingThreshold,
    freeShippingProgress,
    formatPrice,
    setIsCheckoutOpen,
    addToast
  } = useShop();

  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // e.g. 0.20 for 20%

  if (!isCartOpen) return null;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'NOVA20') {
      setAppliedDiscount(0.20);
      addToast('Promo coupon "NOVA20" applied! 20% OFF', 'success');
    } else if (promoCode.trim().length > 0) {
      addToast('Invalid promo code. Try "NOVA20"', 'info');
    }
  };

  const discountAmount = cartSubtotal * appliedDiscount;
  const shippingFee = cartSubtotal >= freeShippingThreshold || cartSubtotal === 0 ? 0 : 15.00;
  const finalTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);

  return (
    <div className="modal-overlay" onClick={() => setIsCartOpen(false)}>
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
            <ShoppingBag size={20} style={{ color: 'var(--sn-primary)' }} />
            <h2 className="headline-sm" style={{ color: 'var(--sn-on-surface)' }}>Your Shopping Cart</h2>
            <span className="badge badge-new">{cart.length} items</span>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--sn-outline)' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div style={{
          padding: '14px 24px',
          backgroundColor: 'var(--sn-surface-container-low)',
          borderBottom: '1px solid var(--sn-outline-variant)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--sn-on-surface)' }}>
              <Truck size={14} style={{ color: 'var(--sn-secondary)' }} />
              {remainingForFreeShipping === 0 ? (
                <span style={{ color: 'var(--sn-secondary)' }}>You've unlocked FREE Express Shipping!</span>
              ) : (
                <span>Add <strong>{formatPrice(remainingForFreeShipping)}</strong> for FREE Shipping</span>
              )}
            </span>
            <span>{Math.round(freeShippingProgress)}%</span>
          </div>
          <div style={{
            width: '100%',
            height: '6px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'var(--sn-outline-variant)',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${freeShippingProgress}%`,
              height: '100%',
              backgroundColor: 'var(--sn-secondary)',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>

        {/* Cart Item List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
          {cart.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {cart.map((item, index) => (
                <div 
                  key={`${item.id}-${item.selectedColor}-${index}`}
                  style={{
                    display: 'flex',
                    gap: '14px',
                    paddingBottom: '16px',
                    borderBottom: '1px solid var(--sn-surface-container-high)',
                    alignItems: 'center'
                  }}
                >
                  <img 
                    src={item.image} 
                    alt={item.name}
                    style={{
                      width: '72px',
                      height: '72px',
                      borderRadius: 'var(--radius-md)',
                      objectFit: 'cover',
                      border: '1px solid var(--sn-outline-variant)'
                    }}
                  />

                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sn-on-surface)', marginBottom: '2px' }}>
                      {item.name}
                    </h4>

                    <div style={{ fontSize: '12px', color: 'var(--sn-outline)', marginBottom: '8px' }}>
                      Color: <span style={{ fontWeight: 600, color: 'var(--sn-on-surface-variant)' }}>{item.selectedColor}</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      {/* Quantity Modifier */}
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        border: '1px solid var(--sn-outline-variant)',
                        borderRadius: 'var(--radius-sm)',
                        height: '28px',
                        padding: '0 2px'
                      }}>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.selectedColor, item.quantity - 1)}
                          style={{ width: '22px', height: '22px', border: 'none', background: 'none', cursor: 'pointer' }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ fontSize: '12px', fontWeight: 700, padding: '0 8px' }}>{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.selectedColor, item.quantity + 1)}
                          style={{ width: '22px', height: '22px', border: 'none', background: 'none', cursor: 'pointer' }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <div style={{ fontSize: '15px', fontWeight: 800, color: 'var(--sn-primary)' }}>
                        {formatPrice(item.price * item.quantity)}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id, item.selectedColor)}
                    style={{ background: 'none', border: 'none', color: 'var(--sn-outline)', cursor: 'pointer', padding: '4px' }}
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '48px 16px' }}>
              <ShoppingBag size={48} style={{ color: 'var(--sn-outline-variant)', marginBottom: '16px' }} />
              <h3 className="headline-sm" style={{ color: 'var(--sn-on-surface)', marginBottom: '8px' }}>Your cart is empty</h3>
              <p className="body-sm" style={{ color: 'var(--sn-outline)', marginBottom: '20px' }}>
                Browse our high-performance gear collection and add items to your cart.
              </p>
              <button 
                className="btn btn-outline" 
                onClick={() => setIsCartOpen(false)}
              >
                Start Shopping
              </button>
            </div>
          )}
        </div>

        {/* Footer & Checkout Action */}
        {cart.length > 0 && (
          <div style={{
            padding: '20px 24px',
            backgroundColor: 'var(--sn-surface-container-lowest)',
            borderTop: '1px solid var(--sn-outline-variant)'
          }}>
            
            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Tag size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--sn-outline)' }} />
                <input
                  type="text"
                  placeholder="Promo code (e.g. NOVA20)"
                  className="input-field"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  style={{ paddingLeft: '34px', height: '38px', fontSize: '12px' }}
                />
              </div>
              <button type="submit" className="btn btn-secondary" style={{ height: '38px', padding: '0 14px', fontSize: '12px' }}>
                Apply
              </button>
            </form>

            {/* Calculations Summary */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--sn-on-surface-variant)' }}>
                <span>Subtotal</span>
                <span>{formatPrice(cartSubtotal)}</span>
              </div>

              {appliedDiscount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--sn-secondary)' }}>
                  <span>Discount (20% OFF)</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--sn-on-surface-variant)' }}>
                <span>Estimated Shipping</span>
                <span>{shippingFee === 0 ? <strong style={{ color: 'var(--sn-secondary)' }}>FREE</strong> : formatPrice(shippingFee)}</span>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '18px',
                fontWeight: 800,
                color: 'var(--sn-on-surface)',
                paddingTop: '10px',
                borderTop: '1px dashed var(--sn-outline-variant)',
                marginTop: '4px'
              }}>
                <span>Total</span>
                <span style={{ color: 'var(--sn-primary)' }}>{formatPrice(finalTotal)}</span>
              </div>
            </div>

            <button
              className="btn btn-primary"
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              style={{ width: '100%', height: '48px', gap: '10px', fontSize: '16px' }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
