'use client';

import React from 'react';

const PILLARS = [
  {
    number: '01',
    title: '380 GSM Heavyweight Cotton',
    desc: 'Woven with high-density combed organic cotton yarn. It delivers a structured, premium drape that never clings and maintains its shape after years of wear.',
  },
  {
    number: '02',
    title: 'Engineered Drop-Shoulder Cut',
    desc: 'Carefully measured shoulder drops and relaxed chest dimensions create a relaxed, contemporary boxy silhouette without feeling oversized or sloppy.',
  },
  {
    number: '03',
    title: 'Fade-Proof Reactive Dyeing',
    desc: 'Each batch undergoes eco-conscious reactive dyeing to lock in deep tonal shades—Obsidian Black, Vintage Olive, Sand Bone—that resist washing fading.',
  },
  {
    number: '04',
    title: 'Zero Synthetic Compromises',
    desc: '100% natural, breathable organic fibers. No cheap polyester blends, no synthetic pilling, and no scratchy interior tags.',
  },
];

export default function WhyFawkish() {
  return (
    <section id="why" className="bg-secondary/50 py-24 px-6 lg:px-12 border-b border-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <p className="text-accent text-[11px] tracking-[0.3em] uppercase font-sans font-semibold">
              The Fawkish Standard
            </p>
          </div>
          <h2 className="font-serif text-foreground text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight">
            Designed with intent. Crafted without compromise.
          </h2>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-card p-8 border border-border flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div>
                <span className="font-serif text-3xl font-light text-accent block mb-6">
                  {pillar.number}
                </span>
                <h3 className="font-sans text-base font-semibold text-foreground mb-3 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed font-sans">
                  {pillar.desc}
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-border/60 flex items-center justify-between text-[10px] font-sans font-semibold text-accent uppercase tracking-wider">
                <span>Verified Spec</span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
