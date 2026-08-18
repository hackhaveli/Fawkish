'use client';

import React, { useEffect, useState, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloating from '@/app/components/WhatsAppFloating';
import { supabase, Product, FALLBACK_PRODUCTS } from '@/lib/supabase';

// ─── WhatsApp Logger ──────────────────────────────────────────────────────────
async function openWhatsApp(productName: string, colorName: string, phoneNumber: string) {
  supabase.from('orders').insert({ product_name: productName, color_name: colorName, status: 'new' }).then(() => {});
  const msg = encodeURIComponent(`Hi, I'm interested in ${productName} (${colorName}) from FAWKISH`);
  window.open(`https://wa.me/${phoneNumber}?text=${msg}`, '_blank');
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ product, whatsappNumber }: { product: Product; whatsappNumber: string }) {
  const [activeVariantIdx, setActiveVariantIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const activeVariant = product.product_variants[activeVariantIdx] || product.product_variants[0];

  if (!activeVariant || !activeVariant.variant_images?.length) return null;

  return (
    <article className="group bg-card border border-border flex flex-col justify-between p-5 hover:shadow-lg transition-all duration-300">
      <div>
        <div className="relative bg-secondary aspect-[4/5] mb-4 overflow-hidden">
          <AppImage
            src={activeVariant.variant_images[activeImageIdx]?.url || '/assets/images/black_oversized_tee.png'}
            alt={activeVariant.variant_images[activeImageIdx]?.alt || product.name}
            fill
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />

          {product.tag && (
            <span className="absolute top-3 left-3 z-20 bg-foreground text-primary-foreground text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 font-sans font-semibold">
              {product.tag}
            </span>
          )}
        </div>

        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <p className="text-muted-foreground text-[10px] tracking-[0.2em] uppercase font-sans mb-1">{product.category}</p>
            <h3 className="text-foreground font-sans font-medium text-sm tracking-wide">{product.name}</h3>
          </div>
          <div className="text-accent font-sans font-bold text-base">₹{product.price}</div>
        </div>

        {/* Color Swatches */}
        {product.product_variants.length > 1 && (
          <div className="flex items-center gap-1.5 mt-3 mb-4">
            {product.product_variants.map((variant, vi) => (
              <button
                key={variant.id}
                onClick={() => {
                  setActiveVariantIdx(vi);
                  setActiveImageIdx(0);
                }}
                title={variant.name}
                className={`w-4 h-4 rounded-full transition-all ${
                  vi === activeVariantIdx ? 'border-accent ring-2 ring-accent/30 scale-110' : 'border-border'
                }`}
                style={{ backgroundColor: variant.hex }}
              />
            ))}
            <span className="text-muted-foreground text-[10px] uppercase font-sans ml-1">{activeVariant.name}</span>
          </div>
        )}
      </div>

      <button
        onClick={() => openWhatsApp(product.name, activeVariant.name, whatsappNumber)}
        className="w-full btn-primary py-3 text-[10px]"
      >
        Order On WhatsApp
      </button>
    </article>
  );
}

// ─── Collection Body ─────────────────────────────────────────────────────────
function CollectionBody() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [products, setProducts] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [phone, setPhone] = useState('1234567890');

  useEffect(() => {
    Promise.all([
      supabase.from('products').select('*, product_variants(*, variant_images(*))').eq('is_active', true).order('sort_order'),
      supabase.from('site_settings').select('value').eq('key', 'whatsapp_number').single(),
    ]).then(([{ data: pData }, { data: sData }]) => {
      if (pData && pData.length > 0) setProducts(pData as Product[]);
      if (sData?.value) setPhone(sData.value);
    }).catch(() => {
      setProducts(FALLBACK_PRODUCTS);
    });
  }, []);

  const categories = ['all', 'Oversized Tees', 'Luxury Hoodies', 'Cuban & Linen Shirts', 'Trousers & Cargos'];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter((p) => p.category?.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="pt-36 pb-24 px-6 lg:px-12 max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-sans text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <span className="text-foreground font-medium">All Men&apos;s Wear</span>
        </nav>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border mb-12">
          <div>
            <span className="text-accent text-[11px] font-sans font-semibold uppercase tracking-[0.25em] block mb-2">
              Full Archive
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-foreground font-normal">
              The FAWKISH Collection
            </h1>
          </div>
          <p className="text-muted-foreground text-sm font-sans">
            Showing {filteredProducts.length} Heavyweight Essentials
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 text-xs font-sans font-semibold uppercase tracking-wider border transition-all ${
                selectedCategory.toLowerCase() === cat.toLowerCase()
                  ? 'bg-foreground text-primary-foreground border-foreground shadow-sm'
                  : 'bg-card text-muted-foreground border-border hover:border-foreground hover:text-foreground'
              }`}
            >
              {cat === 'all' ? 'All Pieces' : cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} whatsappNumber={phone} />
          ))}
        </div>
      </div>

      <Footer />
      <WhatsAppFloating />
    </div>
  );
}

export default function CollectionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground">Loading Collection...</div>}>
      <CollectionBody />
    </Suspense>
  );
}
