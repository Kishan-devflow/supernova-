import React from 'react';
import { ArrowRight, ShieldCheck, Truck, RotateCcw, Star, Zap } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const HeroBanner = () => {
  const { setSelectedCategory } = useShop();

  return (
    <section style={{ 
      position: 'relative', 
      paddingTop: '48px', 
      paddingBottom: '48px',
      background: 'linear-gradient(180deg, var(--sn-surface-container-low) 0%, var(--sn-surface) 100%)',
      borderBottom: '1px solid var(--sn-outline-variant)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: 'var(--gutter-desktop)',
          alignItems: 'center'
        }}>
          
          {/* Left Hero Text Column */}
          <div style={{ gridColumn: 'span 7' }}>
            
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <span className="badge badge-new" style={{ padding: '6px 14px', fontSize: '12px' }}>
                <Zap size={14} style={{ color: 'var(--sn-primary)' }} />
                Spring 2026 Collection Released
              </span>
            </div>

            <h1 className="display-lg" style={{ color: 'var(--sn-on-surface)', marginBottom: '20px' }}>
              Next-Gen Engineering.<br />
              <span style={{ 
                background: 'linear-gradient(135deg, var(--sn-primary) 0%, var(--sn-primary-container) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Unmatched Precision.
              </span>
            </h1>

            <p className="body-lg" style={{ color: 'var(--sn-on-surface-variant)', maxWidth: '540px', marginBottom: '32px' }}>
              Discover ShopNova's curated lineup of high-performance tech, audiophile gear, and ergonomic essentials built for peak efficiency and timeless style.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}>
              <a 
                href="#catalog" 
                className="btn btn-primary"
                onClick={() => setSelectedCategory('All')}
                style={{ padding: '14px 28px', fontSize: '16px' }}
              >
                <span>Explore Catalog</span>
                <ArrowRight size={18} />
              </a>

              <a 
                href="#catalog"
                className="btn btn-secondary"
                onClick={() => setSelectedCategory('Audio')}
                style={{ padding: '14px 24px', fontSize: '16px' }}
              >
                <span>Audio Studio Gear</span>
              </a>
            </div>

            {/* Value Props Bar */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(3, 1fr)', 
              gap: '16px',
              paddingTop: '24px',
              borderTop: '1px solid var(--sn-outline-variant)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ 
                  width: '36px', 
                  height: '36px', 
                  borderRadius: 'var(--radius-full)', 
                  backgroundColor: 'var(--sn-surface-container)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--sn-primary)'
                }}>
                  <Truck size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--sn-on-surface)' }}>Express Shipping</div>
                  <div style={{ fontSize: '12px', color: 'var(--sn-outline)' }}>Free on orders over $150</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ 
                  width: '36px', 
                  height: '36px', 
                  borderRadius: 'var(--radius-full)', 
                  backgroundColor: 'var(--sn-surface-container)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--sn-secondary)'
                }}>
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--sn-on-surface)' }}>2-Year Warranty</div>
                  <div style={{ fontSize: '12px', color: 'var(--sn-outline)' }}>Full coverage hardware</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ 
                  width: '36px', 
                  height: '36px', 
                  borderRadius: 'var(--radius-full)', 
                  backgroundColor: 'var(--sn-surface-container)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--sn-tertiary)'
                }}>
                  <RotateCcw size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--sn-on-surface)' }}>30-Day Returns</div>
                  <div style={{ fontSize: '12px', color: 'var(--sn-outline)' }}>Hassle-free guarantee</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Hero Image Card */}
          <div style={{ gridColumn: 'span 5', position: 'relative' }}>
            
            {/* Main Showcase Image Card */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-xl)',
              padding: '16px',
              boxShadow: 'var(--shadow-level-2)',
              border: '1px solid rgba(199, 196, 216, 0.4)',
              position: 'relative'
            }}>
              <div style={{
                position: 'relative',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                aspectRatio: '4/3',
                backgroundColor: 'var(--sn-surface-container-low)'
              }}>
                <img 
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80" 
                  alt="NovaPulse Studio Headphones"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />

                <span className="badge badge-discount" style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  fontSize: '12px',
                  padding: '6px 12px'
                }}>
                  FLAGSHIP RELEASE
                </span>
              </div>

              <div style={{ padding: '16px 8px 8px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div className="headline-sm" style={{ color: 'var(--sn-on-surface)' }}>NovaPulse ANC Studio</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                    <div style={{ display: 'flex', color: '#f59e0b' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="#f59e0b" stroke="none" />
                      ))}
                    </div>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--sn-on-surface)' }}>4.9</span>
                    <span style={{ fontSize: '12px', color: 'var(--sn-outline)' }}>(328 reviews)</span>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '14px', textDecoration: 'line-through', color: 'var(--sn-outline)' }}>$299.00</div>
                  <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--sn-primary)' }}>$249.00</div>
                </div>
              </div>
            </div>

            {/* Floating Review Badge */}
            <div style={{
              position: 'absolute',
              bottom: '-20px',
              left: '-24px',
              backgroundColor: '#ffffff',
              padding: '12px 18px',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-level-3)',
              border: '1px solid var(--sn-outline-variant)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <div style={{ display: 'flex' }}>
                <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#3525cd', color: '#fff', display: 'grid', placeItems: 'center', fontSize: '12px', fontWeight: 700 }}>JD</span>
                <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#006c49', color: '#fff', display: 'grid', placeItems: 'center', fontSize: '12px', fontWeight: 700, marginLeft: '-8px' }}>SK</span>
                <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#95002b', color: '#fff', display: 'grid', placeItems: 'center', fontSize: '12px', fontWeight: 700, marginLeft: '-8px' }}>AM</span>
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--sn-on-surface)' }}>10,000+ Active Users</div>
                <div style={{ fontSize: '11px', color: 'var(--sn-secondary)', fontWeight: 600 }}>99.4% Positive Rating</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
