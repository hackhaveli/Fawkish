'use client';

import React from 'react';

const ITEMS = [
  '380 GSM Combed Cotton',
  'Complimentary Shipping Over ₹1,999',
  'Double-Stitched Drop Shoulders',
  'Preshrunk Finishing',
  'Direct WhatsApp Orders',
  '100% Organic Fibers',
  'Timeless Menswear Cuts',
];

export default function MarqueeTicker() {
  return (
    <div className="bg-secondary py-3.5 overflow-hidden border-b border-border">
      <div className="marquee-track">
        {[...ITEMS, ...ITEMS, ...ITEMS].map((item, i) => (
          <span
            key={i}
            className="text-foreground text-[10px] sm:text-[11px] tracking-[0.25em] uppercase font-sans font-semibold whitespace-nowrap mx-8 flex items-center gap-3"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
