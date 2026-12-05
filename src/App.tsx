import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { PromoBanner } from './components/PromoBanner';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { ToastContainer } from './components/ToastContainer';

// All 15 Pages
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { CategoryPage } from './pages/CategoryPage';
import { CartPage } from './pages/CartPage';
import { WishlistPage } from './pages/WishlistPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AccountPage } from './pages/AccountPage';
import { OrderHistoryPage } from './pages/OrderHistoryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

import {
  ScrollProgressBar,
  BackToTopButton,
  DeviceViewportSwitcher,
  DeviceMode,
} from './components/ScrollAnimations';
import { FloatingStreetwearAffordances } from './components/FloatingStreetwearAffordances';

const AppContent: React.FC = () => {
  const { currentPage } = useShop();
  const [deviceMode, setDeviceMode] = React.useState<DeviceMode>('auto');

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'shop':
        return <ShopPage />;
      case 'product-details':
        return <ProductDetailsPage />;
      case 'category':
        return <CategoryPage />;
      case 'cart':
        return <CartPage />;
      case 'wishlist':
        return <WishlistPage />;
      case 'login':
        return <LoginPage />;
      case 'register':
        return <RegisterPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'account':
        return <AccountPage />;
      case 'orders':
        return <OrderHistoryPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'privacy':
        return <PrivacyPolicyPage />;
      case 'terms':
        return <TermsPage />;
      default:
        return <HomePage />;
    }
  };

  const getContainerClasses = () => {
    if (deviceMode === 'mobile') {
      return 'max-w-[390px] mx-auto min-h-screen my-4 sm:my-8 border-2 border-zinc-800 rounded-[36px] shadow-[0_0_80px_rgba(255,255,255,0.08)] overflow-hidden transition-all duration-300 relative';
    }
    if (deviceMode === 'tablet') {
      return 'max-w-[768px] mx-auto min-h-screen my-4 sm:my-8 border border-zinc-800 rounded-2xl shadow-[0_0_60px_rgba(255,255,255,0.06)] overflow-hidden transition-all duration-300';
    }
    return 'w-full min-h-screen transition-all duration-300';
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-white flex flex-col font-sans selection:bg-white selection:text-black overflow-x-hidden">
      {/* Top Scroll Indicator */}
      <ScrollProgressBar />

      {/* Main Container Wrapper with PC & Mobile Ratio Support */}
      <div className={getContainerClasses()}>
        {/* Mobile Phone Mockup Dynamic Island (shown only in desktop preview mode) */}
        {deviceMode === 'mobile' && (
          <div className="hidden md:flex justify-center items-center pt-2.5 pb-1 bg-black border-b border-zinc-900/60">
            <div className="w-24 h-5 bg-zinc-950 rounded-full border border-zinc-800/80 flex items-center justify-end px-3">
              <span className="w-2 h-2 rounded-full bg-zinc-900 border border-zinc-700" />
            </div>
          </div>
        )}

        {/* Top Announcement Bar */}
        <PromoBanner />

        {/* Main Navigation Bar */}
        <Navbar />

        {/* Dynamic Page Content */}
        <main className="flex-1">
          {renderCurrentPage()}
        </main>

        {/* Global Footer */}
        <Footer />
      </div>

      {/* Global Slide-over & Modal Layers */}
      <CartDrawer />
      <SearchModal />
      <SizeGuideModal />
      <ToastContainer />

      {/* WhatsApp Quick Concierge & Live Chat Support matching screenshot */}
      <FloatingStreetwearAffordances />

      {/* Back to Top Floating Button */}
      <BackToTopButton />

      {/* PC / Mobile Display Ratio Switcher */}
      <DeviceViewportSwitcher
        currentMode={deviceMode}
        onModeChange={setDeviceMode}
      />
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}
