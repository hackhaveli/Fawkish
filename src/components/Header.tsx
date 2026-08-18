'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

const NAV_LINKS = [
  { label: 'MEN', href: '#products' },
  { label: 'DROPS', href: '#products' },
  { label: 'CATALOG', href: '#products' },
  { label: 'DETAILS', href: '#details' },
  { label: 'REVIEWS', href: '#testimonials' },
];

export default function Header() {
  const [phone, setPhone] = useState('1234567890');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    supabase.from('site_settings').select('value').eq('key', 'whatsapp_number').single()
      .then(({ data }) => {
        if (data?.value) setPhone(data.value);
      });
  }, []);

  const navTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ─── Top Announcement Ribbon ─── */}
      <div className="bg-[#0B111E] text-white h-9 px-4 text-center text-[10px] sm:text-[11px] font-sans font-bold tracking-wider uppercase fixed top-0 left-0 right-0 z-50 flex items-center justify-center">
        <span>🔥 Flat Rs. 500 OFF on Orders Above Rs. 2,999 | Free Express Delivery Above Rs. 1,499</span>
      </div>

      {/* ─── Main White Navbar ─── */}
      <header className="fixed top-9 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-border shadow-xs">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 sm:h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link href="/" className="flex flex-col">
            <span className="font-sans font-black text-xl sm:text-2xl tracking-[0.18em] uppercase text-foreground leading-none">
              FAWKISH
            </span>
            <span className="text-[8px] font-sans font-bold tracking-[0.3em] uppercase text-muted-foreground mt-1">
              Contemporary Streetwear
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => navTo(link.href)}
                className="text-xs font-sans font-bold tracking-[0.18em] uppercase text-foreground hover:text-accent transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons (Search & WhatsApp Bag) */}
          <div className="flex items-center gap-3">
            
            {/* Search Icon Button */}
            <button
              onClick={() => navTo('#products')}
              className="w-10 h-10 rounded-full flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
              aria-label="Search Catalog"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>

            {/* Shopping Bag / WhatsApp Order Trigger */}
            <button
              onClick={() => window.open(`https://wa.me/${phone}?text=Hi%20FAWKISH%2C%20I%20want%20to%20place%20an%20order`, '_blank')}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
              aria-label="Shopping Bag"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-foreground text-primary-foreground text-[9px] font-sans font-bold flex items-center justify-center">
                1
              </span>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-foreground"
              aria-label="Toggle Menu"
            >
              <div className="flex flex-col gap-1.5">
                <span className={`block w-5 h-[1.5px] bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-[4.5px]' : ''}`} />
                <span className={`block w-5 h-[1.5px] bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-[4.5px]' : ''}`} />
              </div>
            </button>

          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <div className="md:hidden bg-white border-b border-border p-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => navTo(link.href)}
                className="text-left font-sans font-bold text-sm tracking-widest uppercase text-foreground py-2 border-b border-border/50"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                window.open(`https://wa.me/${phone}?text=Hi%20FAWKISH`, '_blank');
                setMenuOpen(false);
              }}
              className="btn-black-pill w-full mt-2"
            >
              Order on WhatsApp
            </button>
          </div>
        )}
      </header>
    </>
  );
}