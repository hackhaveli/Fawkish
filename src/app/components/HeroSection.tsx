'use client';

import React, { useEffect, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import { supabase } from '@/lib/supabase';

export default function HeroSection() {
  const [phone, setPhone] = useState('1234567890');

  useEffect(() => {
    supabase.from('site_settings').select('value').eq('key', 'whatsapp_number').single()
      .then(({ data }) => {
        if (data?.value) setPhone(data.value);
      });
  }, []);

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-[#FAFAF8] pt-32 pb-14 overflow-hidden border-b border-border">
      
      {/* Background Soft Glow */}
      <div className="absolute top-10 right-1/4 w-[500px] h-[500px] bg-secondary/80 rounded-full blur-3xl pointer-events-none -z-0 opacity-60" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[560px]">
          
          {/* Left Column: Bold Streetwear Typography (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Brand Header Line */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] font-sans font-bold tracking-[0.25em] uppercase text-foreground">
                FAWKISH MENSWEAR
              </span>
              <div className="h-[2px] w-12 bg-accent" />
            </div>

            {/* Main Headline */}
            <h1 className="font-sans text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.98] text-foreground mb-6">
              STEP AHEAD.<br />
              <span className="text-accent">STAY HEAVY.</span>
            </h1>

            {/* Subtext */}
            <p className="text-muted-foreground font-sans text-base sm:text-lg font-medium leading-relaxed max-w-lg mb-8">
              Timeless Design. Unmatched Comfort. Crafted with 380 GSM organic combed cotton for the perfect structured drop.
            </p>

            {/* Action CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={scrollToProducts}
                className="btn-black-pill flex items-center gap-3"
              >
                <span>DISCOVER NOW</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>

              <button
                onClick={() => window.open(`https://wa.me/${phone}?text=Hi%20FAWKISH%2C%20I%20want%20to%20shop%20the%20new%20drop`, '_blank')}
                className="btn-outline-pill flex items-center gap-2"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.243-1.214l-.252-.149-2.868.852.852-2.868-.149-.252A8 8 0 1112 20z"/>
                </svg>
                <span>ORDER ON WHATSAPP</span>
              </button>
            </div>
          </div>

          {/* Right Column: High-Fashion Editorial Hero Showcase (6 cols) */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            
            <div className="relative w-full max-w-lg aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
              
              {/* High-Resolution Male Apparel Model Image */}
              <AppImage
                src="/assets/images/lookbook_1.png"
                alt="FAWKISH 380 GSM Heavyweight Drop"
                fill
                priority
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Gradient Scrim for floating tags */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />

              {/* Floating Quality Tag Top Left */}
              <div className="absolute top-6 left-6 z-20 bg-white/95 backdrop-blur-md border border-border shadow-md px-4 py-1.5 rounded-full flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-foreground">
                  380 GSM Heavyweight
                </span>
              </div>

              {/* Floating Product Card Bottom */}
              <div className="absolute bottom-6 inset-x-6 z-20 bg-white/95 backdrop-blur-md border border-border/80 rounded-2xl p-4 shadow-xl flex items-center justify-between">
                <div>
                  <h3 className="font-sans font-bold text-sm text-foreground">Heavyweight Boxy Drop Tee</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-sans font-bold text-sm text-accent">₹1,499</span>
                    <span className="text-[10px] text-muted-foreground uppercase font-sans">• 100% Organic Cotton</span>
                  </div>
                </div>

                <button
                  onClick={scrollToProducts}
                  className="bg-foreground text-primary-foreground text-[10px] font-sans font-bold uppercase tracking-widest px-4 py-2.5 rounded-full hover:bg-accent transition-colors"
                >
                  Shop Now
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* ─── Hero Bottom Trust Features Strip ─── */}
        <div className="mt-10 bg-white border border-border rounded-2xl p-4 sm:p-6 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          
          <div className="flex items-center gap-3.5 px-2">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-foreground">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div>
              <p className="font-sans font-bold text-xs uppercase tracking-wider text-foreground">PREMIUM QUALITY</p>
              <p className="text-[11px] text-muted-foreground font-sans">380 GSM Combed Cotton</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-2 md:border-l md:border-border/80">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-foreground">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <div>
              <p className="font-sans font-bold text-xs uppercase tracking-wider text-foreground">SECURE PAYMENTS</p>
              <p className="text-[11px] text-muted-foreground font-sans">100% Safe Checkout &amp; UPI</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-2 md:border-l md:border-border/80">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-foreground">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </div>
            <div>
              <p className="font-sans font-bold text-xs uppercase tracking-wider text-foreground">EASY EXCHANGES</p>
              <p className="text-[11px] text-muted-foreground font-sans">7-Day Perfect Fit Guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-2 md:border-l md:border-border/80">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-foreground">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
            <div>
              <p className="font-sans font-bold text-xs uppercase tracking-wider text-foreground">FAST DELIVERY</p>
              <p className="text-[11px] text-muted-foreground font-sans">Free Shipping Over ₹1,999</p>
            </div>
          </div>

        </div>

      </div>

      {/* ─── Hero Bottom Offer Banner Ticker ─── */}
      <div className="mt-12 bg-[#8C5D35] text-white py-3 overflow-hidden">
        <div className="marquee-track">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-8 mx-6 text-[11px] font-sans font-bold tracking-widest uppercase whitespace-nowrap">
              <span>🔥 FLAT ₹500 OFF On Orders Above ₹2,999</span>
              <span>•</span>
              <span>🔥 FLAT ₹1,000 OFF On Orders Above ₹4,999</span>
              <span>•</span>
              <span>🚚 FREE EXPRESS SHIPPING ABOVE ₹1,999</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}