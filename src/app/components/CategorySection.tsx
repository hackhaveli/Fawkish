'use client';

import React, { useEffect, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import { supabase, Category, FALLBACK_CATEGORIES } from '@/lib/supabase';

export default function CategorySection() {
  const [categories, setCategories] = useState<Category[]>(FALLBACK_CATEGORIES);

  useEffect(() => {
    supabase.from('categories').select('*').eq('is_active', true).order('sort_order')
      .then(({ data }) => {
        if (data && data.length > 0) {
          setCategories(data as Category[]);
        }
      })
      .catch(() => {
        setCategories(FALLBACK_CATEGORIES);
      });
  }, []);

  const handleCategoryClick = (catName: string) => {
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="categories" className="bg-[#FAF8F5] py-20 px-6 lg:px-12 border-b border-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-sans text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-foreground">
              Shop by Category
            </h2>
            <p className="text-xs text-muted-foreground font-sans mt-0.5">
              Engineered silhouettes built for everyday rotation
            </p>
          </div>
          <span className="text-xs font-sans font-bold text-accent uppercase tracking-wider">
            All Categories
          </span>
        </div>

        {/* 4-Card Luxury Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.name)}
              className="group relative aspect-[3/4] overflow-hidden bg-card rounded-2xl border border-border/80 text-left shadow-xs hover:shadow-xl transition-all duration-500 flex flex-col justify-end p-5 sm:p-6"
            >
              {/* Category Background Image */}
              <div className="absolute inset-0 z-0">
                <AppImage
                  src={cat.image}
                  alt={cat.alt || cat.name}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Gradient scrim for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              </div>

              {/* Foreground Category Details */}
              <div className="relative z-10">
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-accent-light mb-1 block">
                  {cat.count}
                </span>
                <h3 className="font-sans text-lg sm:text-xl font-bold text-white mb-2 leading-tight">
                  {cat.name}
                </h3>
                
                <div className="inline-flex items-center gap-1.5 text-white/80 group-hover:text-white text-[11px] font-sans font-bold uppercase tracking-wider transition-colors">
                  <span>Shop Now</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

            </button>
          ))}
        </div>

      </div>
    </section>
  );
}