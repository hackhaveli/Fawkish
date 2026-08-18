'use client';

import React from 'react';

export default function OnSaleSection() {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-white py-16 px-6 lg:px-12 border-b border-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-sans text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-foreground">
            Exclusive Offers
          </h2>
          <span className="text-xs font-sans font-bold text-accent uppercase tracking-wider">
            Limited Time
          </span>
        </div>

        {/* 3 Promo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Promo Card 1: BUY 2 GET 1 FREE */}
          <div
            onClick={scrollToProducts}
            className="group cursor-pointer bg-gradient-to-br from-[#FAFAF8] to-[#F2EFE9] border border-border/80 hover:border-foreground p-8 rounded-3xl flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            <div className="w-24 h-24 bg-foreground text-primary-foreground rounded-2xl flex flex-col items-center justify-center p-3 shadow-md mb-4 group-hover:scale-105 transition-transform">
              <span className="font-sans text-xs font-black uppercase tracking-wider text-accent leading-none">BUY 2</span>
              <span className="font-sans text-xl font-black uppercase text-white my-1 leading-none">GET 1</span>
              <span className="font-sans text-xs font-black uppercase tracking-widest text-accent leading-none">FREE</span>
            </div>
            <h3 className="font-sans text-base font-bold uppercase tracking-wider text-foreground">
              Buy 2 Get 1 Free
            </h3>
            <p className="text-xs font-sans text-muted-foreground mt-1 mb-4">
              On All 380 GSM Heavyweight Tees
            </p>
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-foreground group-hover:text-accent flex items-center gap-1">
              Shop Offer →
            </span>
          </div>

          {/* Promo Card 2: Under 1499 Sale */}
          <div
            onClick={scrollToProducts}
            className="group cursor-pointer bg-gradient-to-br from-[#FAFAF8] to-[#F2EFE9] border border-border/80 hover:border-foreground p-8 rounded-3xl flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            <div className="w-24 h-24 bg-white border border-border rounded-2xl flex flex-col items-center justify-center p-3 shadow-md mb-4 group-hover:scale-105 transition-transform">
              <span className="font-serif italic text-xs font-normal text-muted-foreground leading-none">Under</span>
              <span className="font-sans text-2xl font-black text-foreground tracking-tighter my-0.5 leading-none">₹1499</span>
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-accent leading-none">SALE</span>
            </div>
            <h3 className="font-sans text-base font-bold uppercase tracking-wider text-foreground">
              Under ₹1499
            </h3>
            <p className="text-xs font-sans text-muted-foreground mt-1 mb-4">
              Everyday Summer Essentials
            </p>
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-foreground group-hover:text-accent flex items-center gap-1">
              Shop Offer →
            </span>
          </div>

          {/* Promo Card 3: Flat 25% OFF */}
          <div
            onClick={scrollToProducts}
            className="group cursor-pointer bg-gradient-to-br from-[#FAFAF8] to-[#F2EFE9] border border-border/80 hover:border-foreground p-8 rounded-3xl flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            <div className="w-24 h-24 bg-[#8C5D35] text-white rounded-2xl flex flex-col items-center justify-center p-3 shadow-md mb-4 group-hover:scale-105 transition-transform">
              <span className="font-sans text-[11px] font-black uppercase tracking-widest leading-none">OFF</span>
              <span className="font-sans text-2xl font-black tracking-tight my-0.5 leading-none">25%</span>
              <span className="font-sans text-[9px] font-bold uppercase tracking-widest leading-none">CODE: DROP25</span>
            </div>
            <h3 className="font-sans text-base font-bold uppercase tracking-wider text-foreground">
              Flat 25% OFF
            </h3>
            <p className="text-xs font-sans text-muted-foreground mt-1 mb-4">
              On Hoodies &amp; Tailored Cargos
            </p>
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-foreground group-hover:text-accent flex items-center gap-1">
              Shop Offer →
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
