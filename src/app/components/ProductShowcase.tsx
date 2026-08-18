'use client';

import React, { useEffect, useState, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import { supabase, Product, FALLBACK_PRODUCTS } from '@/lib/supabase';
import QuickViewModal from './QuickViewModal';

// ─── WhatsApp Order ──────────────────────────────────────────────────────────
async function openWhatsApp(productName: string, colorName: string, phoneNumber: string) {
  supabase.from('orders').insert({ product_name: productName, color_name: colorName, status: 'new' }).then(() => {});
  const msg = encodeURIComponent(`Hi, I'm interested in ordering *${productName}* (${colorName}) from FAWKISH.`);
  window.open(`https://wa.me/${phoneNumber}?text=${msg}`, '_blank');
}

// ─── Luxury Streetwear Product Card ───────────────────────────────────────────
function ProductCard({
  product, onQuickView, whatsappNumber,
}: {
  product: Product; onQuickView: (p: Product) => void; whatsappNumber: string;
}) {
  const [varIdx, setVarIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const activeVariant = product.product_variants[varIdx] || product.product_variants[0];
  const images = activeVariant?.variant_images || [];
  const currentImg = (isHovered && images.length > 1) ? images[1]?.url : images[0]?.url || '/assets/images/black_oversized_tee.png';

  const changeVariant = useCallback((i: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setVarIdx(i);
  }, []);

  return (
    <article
      className="group cursor-pointer flex flex-col bg-white border border-[#EBE8E1] rounded-2xl overflow-hidden shadow-xs hover:shadow-2xl hover:border-foreground/40 transition-all duration-300 hover:-translate-y-1.5"
      onClick={() => onQuickView(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ─── Image Container (4:5 Studio Ratio) ─── */}
      <div className="relative w-full aspect-[4/5] bg-[#F7F6F2] overflow-hidden p-4 flex items-center justify-center">
        
        {/* Product Garment Image */}
        <div className="relative w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
          <AppImage
            src={currentImg}
            alt={product.name}
            fill
            className="object-contain"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>

        {/* Top Left Tag Badge */}
        {product.tag && (
          <span className="absolute top-3.5 left-3.5 z-20 bg-foreground text-primary-foreground text-[9px] font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
            {product.tag}
          </span>
        )}

        {/* Top Right Wishlist Heart */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:scale-110 transition-transform shadow-xs"
          aria-label="Wishlist"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill={isLiked ? '#E02424' : 'none'}
            stroke={isLiked ? '#E02424' : 'currentColor'}
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Hover Slide-Up Action Bar */}
        <div className="absolute inset-x-3 bottom-3 z-30 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 bg-white text-foreground hover:bg-foreground hover:text-white py-2.5 rounded-xl text-[10px] tracking-wider uppercase font-sans font-bold transition-colors shadow-lg"
          >
            Quick View
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              openWhatsApp(product.name, activeVariant?.name || 'Default', whatsappNumber);
            }}
            className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center hover:bg-[#1EBE5D] transition-colors shadow-lg flex-shrink-0"
            title="Order directly on WhatsApp"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.243-1.214l-.252-.149-2.868.852.852-2.868-.149-.252A8 8 0 1112 20z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* ─── Card Info Body ─── */}
      <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 bg-white">
        <div>
          {/* Category & Color Swatches Row */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-muted-foreground">
              {product.category}
            </span>

            {/* Color Swatch Dots */}
            {product.product_variants.length > 1 && (
              <div className="flex items-center gap-1">
                {product.product_variants.map((pv, i) => (
                  <button
                    key={pv.id}
                    onClick={(e) => changeVariant(i, e)}
                    className={`w-3.5 h-3.5 rounded-full border transition-all ${
                      i === varIdx ? 'border-foreground ring-2 ring-foreground/20 scale-110' : 'border-border'
                    }`}
                    style={{ backgroundColor: pv.hex }}
                    title={pv.name}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Product Title */}
          <h3 className="font-sans font-bold text-sm text-foreground group-hover:text-accent transition-colors line-clamp-1 leading-snug">
            {product.name}
          </h3>
        </div>

        {/* Pricing Row */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/60">
          <div className="flex items-baseline gap-2">
            <span className="font-sans font-bold text-base text-foreground">₹{product.price}</span>
            {product.original_price && (
              <span className="font-sans text-xs text-muted-foreground line-through">₹{product.original_price}</span>
            )}
          </div>

          {product.discount && (
            <span className="text-[10px] font-sans font-bold text-[#8C5D35] bg-[#F7EFE8] px-2 py-0.5 rounded">
              {product.discount}
            </span>
          )}
        </div>
      </div>

    </article>
  );
}

export default function ProductShowcase() {
  const [products, setProducts] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [phone, setPhone] = useState('1234567890');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    Promise.all([
      supabase.from('products').select('*, product_variants(*, variant_images(*))').eq('is_active', true).order('sort_order'),
      supabase.from('site_settings').select('value').eq('key', 'whatsapp_number').single(),
    ]).then(([{ data: p }, { data: s }]) => {
      if (p && p.length > 0) setProducts(p as Product[]);
      if (s?.value) setPhone(s.value);
    }).catch(() => {
      setProducts(FALLBACK_PRODUCTS);
    });
  }, []);

  return (
    <>
      <section id="products" className="bg-white py-20 px-6 lg:px-12 border-b border-border">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-sans text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-foreground">
                Collection
              </h2>
              <p className="text-xs text-muted-foreground font-sans mt-0.5">
                380 GSM Heavyweight Organic Essentials
              </p>
            </div>
            <span className="text-xs font-sans font-semibold uppercase tracking-wider text-muted-foreground">
              {products.length} Drops
            </span>
          </div>

          {/* 4-Column Clean Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={phone}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          whatsappNumber={phone}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </>
  );
}
