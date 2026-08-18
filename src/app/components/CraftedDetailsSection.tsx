'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function CraftedDetailsSection() {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      title: '380 GSM COMBED YARN',
      desc: 'Soft, luxurious double-knit cotton texture with effortless drape that holds structure all day.',
      img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=300&auto=format&fit=crop',
    },
    {
      title: 'REINFORCED DROP SHOULDERS',
      desc: 'Double-needle flatlock seams engineered to create a relaxed, broad contemporary silhouette.',
      img: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=300&auto=format&fit=crop',
    },
    {
      title: 'ECO-REACTIVE COLOR LOCK',
      desc: 'Deep pigment penetration that locks in rich obsidian and earthy tones through 30+ washes.',
      img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=300&auto=format&fit=crop',
    },
  ];

  return (
    <section className="bg-[#FAF8F5] py-20 px-6 lg:px-12 border-b border-border overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Feature Callouts & Details (7 cols) */}
          <div className="lg:col-span-7">
            
            {/* Top Brand Tag */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-foreground text-primary-foreground rounded-full flex items-center justify-center font-serif text-xs font-bold">
                F
              </div>
              <span className="bg-foreground text-primary-foreground text-[10px] font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1">
                ★ THE FAWKISH STANDARD
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-foreground leading-[1.05] mb-8">
              CRAFTED FOR<br />
              <span className="text-accent">DETAILS THAT MATTER.</span>
            </h2>

            {/* 3 Detail Callout Rows with Round Zoom Circles */}
            <div className="space-y-4 mb-10">
              {features.map((feat, i) => (
                <div
                  key={feat.title}
                  onClick={() => setActiveFeature(i)}
                  className={`cursor-pointer p-4 rounded-2xl transition-all duration-300 flex items-center gap-5 border ${
                    activeFeature === i
                      ? 'bg-white border-foreground shadow-md'
                      : 'bg-white/40 border-border/60 hover:bg-white/80'
                  }`}
                >
                  {/* Circular Zoom Thumbnail with Fabric Texture */}
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-border flex-shrink-0 relative shadow-xs">
                    <AppImage src={feat.img} alt={feat.title} fill className="object-cover" />
                  </div>

                  {/* Feature Text */}
                  <div>
                    <h3 className="font-sans font-black text-xs sm:text-sm uppercase tracking-wider text-foreground mb-1">
                      {feat.title}
                    </h3>
                    <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* 4 Guarantee Cards Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { title: 'VINTAGE DROP FIT', sub: 'Structured boxy silhouette' },
                { title: 'ALL-DAY COMFORT', sub: '100% breathable organic' },
                { title: 'PREMIUM COTTON', sub: '380 GSM double-knit' },
                { title: 'ZERO POLYESTER', sub: 'Pure natural fibers' },
              ].map((pill) => (
                <div key={pill.title} className="bg-white border border-border/80 p-3 rounded-xl text-center shadow-xs">
                  <p className="font-sans font-bold text-[10px] uppercase text-foreground">{pill.title}</p>
                  <p className="font-sans text-[9px] text-muted-foreground mt-0.5">{pill.sub}</p>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Clean Garment Showcase (5 cols) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            <div className="relative w-full max-w-md aspect-[4/5] bg-white rounded-3xl p-4 shadow-xl border border-border/80 flex items-center justify-center overflow-hidden">
              
              <AppImage
                src="/assets/images/lookbook_2.png"
                alt="Crafted for details menswear"
                fill
                className="object-cover object-top rounded-2xl"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />

              {/* Circular Badge Stamp Top Right */}
              <div className="absolute top-6 right-6 z-20 w-20 h-20 bg-white/95 backdrop-blur-md rounded-full border border-border shadow-lg flex flex-col items-center justify-center text-center p-2">
                <span className="text-[8px] font-sans font-bold text-accent uppercase tracking-wider">FAWKISH</span>
                <span className="font-serif text-sm font-bold text-foreground">380</span>
                <span className="text-[7px] font-sans text-muted-foreground uppercase">GSM HEAVY</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
