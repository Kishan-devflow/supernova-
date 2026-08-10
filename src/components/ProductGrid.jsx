import React from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './ProductCard';
import { PackageSearch, RefreshCw } from 'lucide-react';

export const ProductGrid = () => {
  const { products, selectedCategory, searchQuery, sortBy, setSelectedCategory, setSearchQuery } = useShop();

  // Filter products by category and search
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // 'featured' retains original order
  });

  return (
    <section style={{ paddingBottom: '64px' }}>
      <div className="container">
        
        {/* Results Metadata Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <div style={{ fontSize: '14px', color: 'var(--sn-on-surface-variant)', fontWeight: 600 }}>
            Showing <span style={{ color: 'var(--sn-on-surface)', fontWeight: 700 }}>{sortedProducts.length}</span> items
            {selectedCategory !== 'All' && <span> in <strong style={{ color: 'var(--sn-primary)' }}>{selectedCategory}</strong></span>}
          </div>
        </div>

        {/* Product Grid Layout */}
        {sortedProducts.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 'var(--gutter-desktop)'
          }}>
            {sortedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div style={{
            textAlign: 'center',
            padding: '64px 24px',
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--sn-outline-variant)',
            boxShadow: 'var(--shadow-level-1)'
          }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'var(--sn-surface-container)',
              color: 'var(--sn-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px auto'
            }}>
              <PackageSearch size={32} />
            </div>

            <h3 className="headline-md" style={{ color: 'var(--sn-on-surface)', marginBottom: '8px' }}>
              No Products Found
            </h3>
            
            <p className="body-md" style={{ color: 'var(--sn-on-surface-variant)', maxWidth: '400px', margin: '0 auto 24px auto' }}>
              We couldn't find any products matching your search term "{searchQuery}" or selected category filters.
            </p>

            <button
              className="btn btn-primary"
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              style={{ gap: '8px' }}
            >
              <RefreshCw size={16} />
              <span>Reset Search Filters</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
