import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { X, CheckCircle2, ShieldCheck, CreditCard, Lock, ArrowRight, Truck, PackageCheck, Sparkles } from 'lucide-react';

export const CheckoutModal = () => {
  const { 
    isCheckoutOpen, 
    setIsCheckoutOpen, 
    cart, 
    cartSubtotal, 
    clearCart, 
    formatPrice,
    addToast 
  } = useShop();

  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Confirmation
  const [formData, setFormData] = useState({
    fullName: 'Alex Vance',
    email: 'alex.vance@example.com',
    address: '742 Evergreen Terrace',
    city: 'San Francisco',
    zipCode: '94107',
    cardNumber: '•••• •••• •••• 4242',
    cardExpiry: '08/28',
    cardCvc: '888'
  });

  const [orderTrackingId, setOrderTrackingId] = useState('');

  if (!isCheckoutOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step === 1) {
      if (!formData.fullName || !formData.email || !formData.address) {
        addToast('Please complete all required shipping fields', 'info');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      const generatedId = `SN-${Math.floor(1000 + Math.random() * 9000)}-X${Math.floor(10 + Math.random() * 90)}`;
      setOrderTrackingId(generatedId);
      clearCart();
      setStep(3);
      addToast('Order successfully placed! Thank you for shopping with ShopNova.', 'success');
    }
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setStep(1);
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div 
        className="modal-card" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '640px', padding: '32px' }}
      >
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--sn-primary)',
              color: '#ffffff',
              display: 'grid',
              placeItems: 'center'
            }}>
              <Lock size={18} />
            </div>
            <div>
              <h2 className="headline-sm" style={{ color: 'var(--sn-on-surface)' }}>Express Checkout</h2>
              <div style={{ fontSize: '12px', color: 'var(--sn-secondary)', fontWeight: 600 }}>256-bit Encrypted SSL Security</div>
            </div>
          </div>

          <button onClick={handleClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--sn-outline)' }}>
            <X size={20} />
          </button>
        </div>

        {/* Stepper Header */}
        {step < 3 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
            <div style={{
              flex: 1,
              padding: '8px 12px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: step === 1 ? 'var(--sn-surface-container)' : 'var(--sn-surface-container-low)',
              color: step === 1 ? 'var(--sn-primary)' : 'var(--sn-outline)',
              fontWeight: 700,
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <Truck size={16} /> 1. Shipping Details
            </div>

            <div style={{
              flex: 1,
              padding: '8px 12px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: step === 2 ? 'var(--sn-surface-container)' : 'var(--sn-surface-container-low)',
              color: step === 2 ? 'var(--sn-primary)' : 'var(--sn-outline)',
              fontWeight: 700,
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <CreditCard size={16} /> 2. Payment Method
            </div>
          </div>
        )}

        {/* Step 1: Shipping Form */}
        {step === 1 && (
          <form onSubmit={handleNextStep}>
            <div style={{ display: 'grid', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label className="label-md" style={{ display: 'block', marginBottom: '6px', color: 'var(--sn-on-surface)' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  className="input-field"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="label-md" style={{ display: 'block', marginBottom: '6px', color: 'var(--sn-on-surface)' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  className="input-field"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="label-md" style={{ display: 'block', marginBottom: '6px', color: 'var(--sn-on-surface)' }}>
                  Street Shipping Address
                </label>
                <input
                  type="text"
                  name="address"
                  className="input-field"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label className="label-md" style={{ display: 'block', marginBottom: '6px', color: 'var(--sn-on-surface)' }}>
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    className="input-field"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="label-md" style={{ display: 'block', marginBottom: '6px', color: 'var(--sn-on-surface)' }}>
                    ZIP / Postal Code
                  </label>
                  <input
                    type="text"
                    name="zipCode"
                    className="input-field"
                    value={formData.zipCode}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid var(--sn-outline-variant)' }}>
              <div>
                <div style={{ fontSize: '12px', color: 'var(--sn-outline)' }}>Order Subtotal:</div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--sn-primary)' }}>{formatPrice(cartSubtotal)}</div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ padding: '12px 28px', gap: '8px' }}>
                <span>Continue to Payment</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Payment Form */}
        {step === 2 && (
          <form onSubmit={handleNextStep}>
            <div style={{
              backgroundColor: 'var(--sn-surface-container-low)',
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              marginBottom: '20px',
              border: '1px solid var(--sn-outline-variant)'
            }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--sn-on-surface)', marginBottom: '4px' }}>
                Shipping To:
              </div>
              <div style={{ fontSize: '14px', color: 'var(--sn-on-surface-variant)' }}>
                {formData.fullName} • {formData.address}, {formData.city} {formData.zipCode}
              </div>
            </div>

            <div style={{ display: 'grid', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label className="label-md" style={{ display: 'block', marginBottom: '6px', color: 'var(--sn-on-surface)' }}>
                  Card Number
                </label>
                <input
                  type="text"
                  name="cardNumber"
                  className="input-field"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label className="label-md" style={{ display: 'block', marginBottom: '6px', color: 'var(--sn-on-surface)' }}>
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    name="cardExpiry"
                    className="input-field"
                    value={formData.cardExpiry}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="label-md" style={{ display: 'block', marginBottom: '6px', color: 'var(--sn-on-surface)' }}>
                    CVC Code
                  </label>
                  <input
                    type="text"
                    name="cardCvc"
                    className="input-field"
                    value={formData.cardCvc}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid var(--sn-outline-variant)' }}>
              <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>
                Back
              </button>

              <button type="submit" className="btn btn-primary" style={{ padding: '12px 28px', gap: '8px' }}>
                <ShieldCheck size={18} />
                <span>Pay {formatPrice(cartSubtotal)} & Complete</span>
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Order Confirmation */}
        {step === 3 && (
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: '#e6f4ea',
              color: 'var(--sn-secondary)',
              display: 'grid',
              placeItems: 'center',
              margin: '0 auto 16px auto'
            }}>
              <CheckCircle2 size={36} />
            </div>

            <h3 className="headline-md" style={{ color: 'var(--sn-on-surface)', marginBottom: '6px' }}>
              Order Confirmed!
            </h3>

            <p className="body-md" style={{ color: 'var(--sn-on-surface-variant)', marginBottom: '24px' }}>
              Your order receipt has been sent to <strong>{formData.email}</strong>.
            </p>

            <div style={{
              backgroundColor: 'var(--sn-surface-container-low)',
              borderRadius: 'var(--radius-lg)',
              padding: '20px',
              marginBottom: '28px',
              border: '1px solid var(--sn-outline-variant)',
              textAlign: 'left'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--sn-outline)', textTransform: 'uppercase' }}>
                  Tracking Number
                </span>
                <span className="badge badge-new" style={{ fontSize: '13px' }}>
                  {orderTrackingId}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '12px', borderTop: '1px solid var(--sn-outline-variant)' }}>
                <PackageCheck size={20} style={{ color: 'var(--sn-secondary)' }} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--sn-on-surface)' }}>Estimated Delivery</div>
                  <div style={{ fontSize: '12px', color: 'var(--sn-outline)' }}>2-3 Business Days via Express Courier</div>
                </div>
              </div>
            </div>

            <button className="btn btn-primary" onClick={handleClose} style={{ width: '100%', height: '44px' }}>
              Return to Storefront
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
