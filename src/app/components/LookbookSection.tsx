'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';

const LOOKS = [
  {
    id: 1,
    title: 'The Obsidian Silhouette',
    subtitle: 'Look 01 — Urban Minimalist',
    desc: '380 GSM Heavyweight Boxy Tee in Obsidian Black paired with Tailored Pleated Utility Cargos in Deep Espresso.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop',
    items: ['Heavyweight Boxy Tee — ₹1,499', 'Tailored Utility Cargos — ₹2,699'],
  },
  {
    id: 2,
    title: 'The Riviera Linen Set',
    subtitle: 'Look 02 — Weekend Rotation',
    desc: 'Resort Linen Cuban Collar Shirt in Ecru Natural layered over a Classic Chalk White Waffle Longsleeve.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
    items: ['Resort Linen Cuban Shirt — ₹2,199', 'Classic Waffle Longsleeve — ₹1,899'],
  },
];

export default function LookbookSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentLook = LOOKS[activeIdx];

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-background py-24 px-6 lg:px-12 border-b border-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <p className="text-accent text-[11px] tracking-[0.3em] uppercase font-sans font-semibold">
                Style Studio
              </p>
            </div>
            <h2 className="font-serif text-foreground text-3xl sm:text-4xl lg:text-5xl font-normal">
              The FAWKISH Lookbook
            </h2>
          </div>

          {/* Look Switcher Buttons */}
          <div className="flex gap-2">
            {LOOKS.map((look, i) => (
              <button
                key={look.id}
                onClick={() => setActiveIdx(i)}
                className={`px-5 py-2.5 text-xs font-sans font-semibold tracking-widest uppercase transition-all border ${
                  i === activeIdx
                    ? 'bg-foreground text-primary-foreground border-foreground shadow-sm'
                    : 'bg-card text-muted-foreground border-border hover:border-foreground hover:text-foreground'
                }`}
              >
                Look 0{i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Lookbook 50/50 Editorial Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-card border border-border overflow-hidden shadow-sm">
          
          {/* Large Image (7 cols) */}
          <div className="lg:col-span-7 relative aspect-[4/5] lg:aspect-auto lg:min-h-[560px] bg-secondary">
            <AppImage
              src={currentLook.image}
              alt={currentLook.title}
              fill
              className="object-cover object-top transition-opacity duration-700"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </div>

          {/* Look Details (5 cols) */}
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-16 flex flex-col justify-between bg-card">
            <div>
              <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-accent block mb-3">
                {currentLook.subtitle}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-foreground font-normal mb-6">
                {currentLook.title}
              </h3>
              <p className="text-muted-foreground font-sans text-sm sm:text-base leading-relaxed mb-8">
                {currentLook.desc}
              </p>

              {/* Items in Look */}
              <div className="bg-secondary/70 p-6 border border-border mb-8">
                <p className="text-[11px] font-sans font-semibold uppercase tracking-wider text-foreground mb-3">
                  Pieces in this look:
                </p>
                <ul className="space-y-2 text-xs font-sans text-muted-foreground">
                  {currentLook.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span className="font-medium text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action CTA */}
            <button
              onClick={scrollToProducts}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <span>Shop Pieces In This Look</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
