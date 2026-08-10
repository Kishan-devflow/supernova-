import React, { useState } from 'react';
import { Sparkles, Send, Shield, Truck, CreditCard, Lock, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Footer = () => {
  const { addToast } = useShop();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      addToast('Thank you for subscribing to ShopNova VIP Insider!', 'success');
      setNewsletterEmail('');
    }
  };

  return (
    <footer style={{ 
      backgroundColor: '#ffffff', 
      borderTop: '1px solid var(--sn-outline-variant)',
      paddingTop: '64px',
      paddingBottom: '32px'
    }}>
      <div className="container">
        
        {/* Top Newsletter Card */}
        <div style={{
          backgroundColor: 'var(--sn-surface-container-low)',
          borderRadius: 'var(--radius-xl)',
          padding: '36px var(--margin-desktop)',
          marginBottom: '64px',
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '24px',
          alignItems: 'center',
          border: '1px solid var(--sn-outline-variant)'
        }}>
          <div style={{ gridColumn: 'span 7' }}>
            <span className="badge badge-new" style={{ marginBottom: '12px' }}>
              VIP ShopNova Club
            </span>
            <h3 className="headline-lg" style={{ color: 'var(--sn-on-surface)', marginBottom: '8px' }}>
              Subscribe & Save 15% on Your Next Order
            </h3>
            <p className="body-md" style={{ color: 'var(--sn-on-surface-variant)' }}>
              Join 45,000+ tech enthusiasts for exclusive launch drops, private sales, and engineering breakdowns.
            </p>
          </div>

          <div style={{ gridColumn: 'span 5' }}>
            {subscribed ? (
              <div style={{
                padding: '14px 20px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: '#e6f4ea',
                color: 'var(--sn-secondary)',
                fontWeight: 700,
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Check size={18} /> Subscribed! Use promo code <strong>NOVA20</strong> at checkout.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  className="input-field"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  style={{ height: '48px', backgroundColor: '#ffffff' }}
                />
                <button type="submit" className="btn btn-primary" style={{ height: '48px', padding: '0 24px', gap: '8px' }}>
                  <span>Join</span>
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: 'var(--gutter-desktop)',
          paddingBottom: '48px',
          borderBottom: '1px solid var(--sn-surface-container)'
        }}>
          
          {/* Brand Info Column */}
          <div style={{ gridColumn: 'span 4' }}>
            <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none', marginBottom: '16px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, var(--sn-primary) 0%, var(--sn-primary-container) 100%)',
                display: 'grid',
                placeItems: 'center',
                color: '#ffffff'
              }}>
                <Sparkles size={18} />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 800, color: 'var(--sn-on-surface)' }}>
                Shop<span style={{ color: 'var(--sn-primary)' }}>Nova</span>
              </span>
            </a>

            <p className="body-sm" style={{ color: 'var(--sn-on-surface-variant)', maxWidth: '300px', marginBottom: '20px' }}>
              ShopNova is a next-generation digital commerce platform engineered for ultra-fast performance, minimalist aesthetics, and uncompromising utility.
            </p>

            <div style={{ display: 'flex', gap: '12px' }}>
              <span className="badge badge-stock">• ISO 27001 Certified</span>
              <span className="badge badge-new">• Global Express</span>
            </div>
          </div>

          {/* Catalog Column */}
          <div style={{ gridColumn: 'span 2' }}>
            <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--sn-on-surface)', textTransform: 'uppercase', marginBottom: '16px' }}>
              Shop Categories
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              <li><a href="#catalog" style={{ color: 'var(--sn-on-surface-variant)', textDecoration: 'none' }}>Studio Audio</a></li>
              <li><a href="#catalog" style={{ color: 'var(--sn-on-surface-variant)', textDecoration: 'none' }}>Smart Wearables</a></li>
              <li><a href="#catalog" style={{ color: 'var(--sn-on-surface-variant)', textDecoration: 'none' }}>Mechanical Gear</a></li>
              <li><a href="#catalog" style={{ color: 'var(--sn-on-surface-variant)', textDecoration: 'none' }}>Desk Accessories</a></li>
            </ul>
          </div>

          {/* Customer Support Column */}
          <div style={{ gridColumn: 'span 3' }}>
            <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--sn-on-surface)', textTransform: 'uppercase', marginBottom: '16px' }}>
              Customer Care
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              <li><a href="#" style={{ color: 'var(--sn-on-surface-variant)', textDecoration: 'none' }}>Order Tracking & Status</a></li>
              <li><a href="#" style={{ color: 'var(--sn-on-surface-variant)', textDecoration: 'none' }}>Shipping & Global Delivery</a></li>
              <li><a href="#" style={{ color: 'var(--sn-on-surface-variant)', textDecoration: 'none' }}>30-Day Return Portal</a></li>
              <li><a href="#" style={{ color: 'var(--sn-on-surface-variant)', textDecoration: 'none' }}>Hardware Warranty Claim</a></li>
            </ul>
          </div>

          {/* Legal & Trust Column */}
          <div style={{ gridColumn: 'span 3' }}>
            <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--sn-on-surface)', textTransform: 'uppercase', marginBottom: '16px' }}>
              Trust & Legal
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              <li><a href="#" style={{ color: 'var(--sn-on-surface-variant)', textDecoration: 'none' }}>Privacy Policy & GDPR</a></li>
              <li><a href="#" style={{ color: 'var(--sn-on-surface-variant)', textDecoration: 'none' }}>Terms of Service</a></li>
              <li><a href="#" style={{ color: 'var(--sn-on-surface-variant)', textDecoration: 'none' }}>Security Disclosures</a></li>
              <li><a href="#" style={{ color: 'var(--sn-on-surface-variant)', textDecoration: 'none' }}>Environmental Commitment</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Payments */}
        <div style={{
          paddingTop: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '13px',
          color: 'var(--sn-outline)'
        }}>
          <div>
            © 2026 ShopNova Inc. All rights reserved. Built with precision for digital commerce.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontWeight: 700 }}>
            <span>VISA</span>
            <span>MASTERCARD</span>
            <span>APPLE PAY</span>
            <span>PAYPAL</span>
            <span>STRIPE</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
