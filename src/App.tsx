import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from './components/Header';
import { CartSidebar } from './components/CartSidebar';
import { CartProvider } from './context/CartContext';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { HairPage } from './pages/HairPage';
import { HandPage } from './pages/HandPage';
import { NailsPage } from './pages/NailsPage';
import { EyebrowPage } from './pages/EyebrowPage';
import { TonguePage } from './pages/TonguePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AccountPage } from './pages/AccountPage';
import { OrdersPage } from './pages/OrdersPage';
import { WishlistPage } from './pages/WishlistPage';
import { BlogPage } from './pages/BlogPage';
import { FAQPage } from './pages/FAQPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ReturnsPage } from './pages/ReturnsPage';
import { ShippingPage } from './pages/ShippingPage';
import { CheckoutPage } from './pages/CheckoutPage';

type PageType = 'home' | 'products' | 'hair' | 'hand' | 'nails' | 'eyebrow' | 'tongue' | 
                'about' | 'contact' | 'account' | 'orders' | 'wishlist' | 'blog' | 
                'faq' | 'terms' | 'privacy' | 'returns' | 'shipping' | 'checkout';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
    setIsCartOpen(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'products':
        return <ProductsPage onNavigate={handleNavigate} />;
      case 'hair':
        return <HairPage onNavigate={handleNavigate} />;
      case 'hand':
        return <HandPage onNavigate={handleNavigate} />;
      case 'nails':
        return <NailsPage onNavigate={handleNavigate} />;
      case 'eyebrow':
        return <EyebrowPage onNavigate={handleNavigate} />;
      case 'tongue':
        return <TonguePage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case 'account':
        return <AccountPage onNavigate={handleNavigate} />;
      case 'orders':
        return <OrdersPage onNavigate={handleNavigate} />;
      case 'wishlist':
        return <WishlistPage onNavigate={handleNavigate} />;
      case 'blog':
        return <BlogPage onNavigate={handleNavigate} />;
      case 'faq':
        return <FAQPage onNavigate={handleNavigate} />;
      case 'terms':
        return <TermsPage onNavigate={handleNavigate} />;
      case 'privacy':
        return <PrivacyPage onNavigate={handleNavigate} />;
      case 'returns':
        return <ReturnsPage onNavigate={handleNavigate} />;
      case 'shipping':
        return <ShippingPage onNavigate={handleNavigate} />;
      case 'checkout':
        return <CheckoutPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Header 
          onNavigate={handleNavigate} 
          onCartToggle={() => setIsCartOpen(!isCartOpen)}
          currentPage={currentPage}
        />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {isCartOpen && (
            <CartSidebar onClose={() => setIsCartOpen(false)} />
          )}
        </AnimatePresence>
      </div>
    </CartProvider>
  );
};

export default App;