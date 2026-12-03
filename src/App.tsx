import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CategoryStrip } from './components/CategoryStrip';
import { CampaignSection } from './components/CampaignSection';
import { TrustBadges } from './components/TrustBadges';
import { ProductSection } from './components/ProductSection';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchModal } from './components/SearchModal';
import { Toast } from './components/Toast';
import { LoginPage } from './pages/LoginPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';

const MainRouter: React.FC = () => {
  const { currentPath } = useShop();

  if (currentPath === '/login') {
    return <LoginPage />;
  }
  if (currentPath === '/wishlist') {
    return <WishlistPage />;
  }
  if (currentPath === '/cart') {
    return <CartPage />;
  }

  return (
    <>
      {/* 1. Hero Section ("FASHION THAT MOVES WITH YOU" + "VIBE WARE") */}
      <HeroSection />

      {/* 2. Category Showcase Strip (MEN, WOMEN, KIDS in dark bar) */}
      <CategoryStrip />

      {/* 3. Campaign Section ("NEW SEASON / NEW VIBES") */}
      <CampaignSection />

      {/* 4. Trust Badges (Fast Delivery, Easy Returns, Quality, Payment) */}
      <TrustBadges />

      {/* 5. Best of Vibe Ware Product Grid */}
      <ProductSection />

      {/* 6. Newsletter / VIP Club */}
      <Newsletter />
    </>
  );
};

export const App: React.FC = () => {
  return (
    <ShopProvider>
      <div className="min-h-screen flex flex-col bg-[#dedcd7] text-black selection:bg-black selection:text-white">
        {/* Top Announcement Bar */}
        <TopBar />

        {/* Sticky Luxury Navbar */}
        <Navbar />

        {/* Main Content Area (Home or Dedicated Pages) */}
        <main className="grow">
          <MainRouter />
        </main>

        {/* Luxury Footer */}
        <Footer />

        {/* Global Interactive Modals & Toast */}
        <QuickViewModal />
        <SearchModal />
        <Toast />
      </div>
    </ShopProvider>
  );
};

export default App;
