import React from 'react';
import { ShopProvider } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductGrid } from './components/ProductGrid';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ToastContainer } from './components/Toast';
import { Footer } from './components/Footer';
import './styles/main.css';

export function App() {
  return (
    <ShopProvider>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <HeroBanner />
          <CategoryFilter />
          <ProductGrid />
        </main>
        <Footer />

        {/* Dynamic Modals & Drawers */}
        <QuickViewModal />
        <CartDrawer />
        <WishlistDrawer />
        <CheckoutModal />
        <ToastContainer />
      </div>
    </ShopProvider>
  );
}

export default App;
