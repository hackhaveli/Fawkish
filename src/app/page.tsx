import React from 'react';
import Header from '@/components/Header';
import HeroSection from './components/HeroSection';
import OnSaleSection from './components/OnSaleSection';
import CategorySection from './components/CategorySection';
import ProductShowcase from './components/ProductShowcase';
import CraftedDetailsSection from './components/CraftedDetailsSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from '@/components/Footer';
import WhatsAppFloating from './components/WhatsAppFloating';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Header with Top Sale Ribbon & Logo */}
      <Header />

      {/* 2. Hero with Bold Streetwear Title, Magazine-Grade Model Drop & Trust Bar */}
      <HeroSection />

      {/* 3. On Sale Graphic Offer Cards (Buy 2 Get 1, Under 1499, Off 25%) */}
      <OnSaleSection />

      {/* 4. Shop By Category Visual Cards */}
      <CategorySection />

      {/* 5. Collection Product Grid with Clean 4:5 Streetwear Cards */}
      <ProductShowcase />

      {/* 6. "Crafted For Details That Matter" Heavyweight 380 GSM Feature Section */}
      <div id="details">
        <CraftedDetailsSection />
      </div>

      {/* 7. "What Our Customers Say" 4-Card Review Strip */}
      <TestimonialsSection />

      {/* 8. Urban Luxury Navy Footer with Email Subscribe & Links */}
      <Footer />

      {/* 9. Floating WhatsApp Action */}
      <WhatsAppFloating />
    </main>
  );
}