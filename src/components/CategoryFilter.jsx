import React from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/products';
import { SlidersHorizontal, Grid, X } from 'lucide-react';

export const CategoryFilter = () => {
  const { 
    products, 
    selectedCategory, 
    setSelectedCategory, 
    sortBy, 
    setSortBy,
    searchQuery,
    setSearchQuery 
  } = useShop();

  const getCategoryCount = (cat) => {
    if (cat === 'All') return products.length;
    return products.filter(p => p.category === cat).length;
  };

  return (
    <div id="catalog" style={{ paddingTop: '36px', paddingBottom: '20px' }}>
      <div className="container">
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          paddingBottom: '20px',
          borderBottom: '1px solid var(--sn-outline-variant)'
        }}>
          
          {/* Category Pill Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
            {CATEGORIES.map(category => {
              const isActive = selectedCategory === category;
              const count = getCategoryCount(category);
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`btn ${isActive ? 'btn-primary' : 'btn-outline'}`}
                  style={{
                    borderRadius: 'var(--radius-full)',
                    padding: '8px 18px',
                    fontSize: '13px',
                    gap: '6px'
                  }}
                >
                  <span>{category}</span>
                  <span style={{
                    fontSize: '11px',
                    padding: '2px 6px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: isActive ? 'rgba(255, 255, 255, 0.25)' : 'var(--sn-surface-container)',
                    color: isActive ? '#ffffff' : 'var(--sn-on-surface-variant)',
                    fontWeight: 700
                  }}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sort By Dropdown Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <SlidersHorizontal size={16} style={{ color: 'var(--sn-outline)' }} />
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--sn-on-surface-variant)' }}>Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '8px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--sn-outline-variant)',
                backgroundColor: 'var(--sn-surface-container-lowest)',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--sn-on-surface)',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="featured">Featured Collection</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>

        </div>

        {/* Active Filter Tags */}
        {(selectedCategory !== 'All' || searchQuery) && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '16px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--sn-outline)', textTransform: 'uppercase' }}>
              Active Filters:
            </span>

            {selectedCategory !== 'All' && (
              <span className="badge badge-new" style={{ padding: '6px 12px', gap: '6px', fontSize: '12px' }}>
                Category: {selectedCategory}
                <X size={12} style={{ cursor: 'pointer' }} onClick={() => setSelectedCategory('All')} />
              </span>
            )}

            {searchQuery && (
              <span className="badge badge-new" style={{ padding: '6px 12px', gap: '6px', fontSize: '12px' }}>
                Search: "{searchQuery}"
                <X size={12} style={{ cursor: 'pointer' }} onClick={() => setSearchQuery('')} />
              </span>
            )}

            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--sn-primary)',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              Reset All
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
