'use client';

import React, { useState, useEffect, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import { Product } from '@/lib/supabase';

interface Props {
  product: Product;
  whatsappNumber: string;
  onClose: () => void;
}

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export default function QuickViewModal({ product, whatsappNumber, onClose }: Props) {
  const [varIdx, setVarIdx] = useState(0);
  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState('L');

  const activeVariant = product.product_variants[varIdx] || product.product_variants[0];
  const images = activeVariant?.variant_images || [];
  const currentImg = images[imgIdx]?.url || '/assets/images/black_oversized_tee.png';

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  const orderOnWhatsApp = useCallback(() => {
    const msg = encodeURIComponent(
      `Hi FAWKISH, I would like to order:\n\n` +
      `🛍️ Product: ${product.name}\n` +
      `🎨 Color: ${activeVariant?.name || 'Default'}\n` +
      `📏 Size: ${size}\n` +
      `💰 Price: ₹${product.price}\n\n` +
      `Please confirm availability & delivery timeline.`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${msg}`, '_blank');
  }, [product, activeVariant, size, whatsappNumber]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 lg:p-8">
      {/* Dark overlay backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="modal-enter relative bg-white border border-border/80 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl shadow-2xl z-10 grid grid-cols-1 md:grid-cols-12">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm border border-border flex items-center justify-center text-foreground hover:bg-foreground hover:text-white transition-colors shadow-xs"
          aria-label="Close modal"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Left Column: Image Gallery (6 cols) */}
        <div className="md:col-span-6 bg-[#F7F6F2] relative flex flex-col justify-between p-5 sm:p-6 rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-white border border-border/40 shadow-xs flex items-center justify-center p-2">
            <AppImage
              src={currentImg}
              alt={product.name}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2.5 mt-3 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={`w-14 h-14 relative rounded-xl border overflow-hidden flex-shrink-0 transition-all ${
                    i === imgIdx ? 'border-foreground ring-2 ring-foreground/20 scale-105' : 'border-border opacity-70 hover:opacity-100'
                  }`}
                >
                  <AppImage src={img.url} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Details & Purchase (6 cols) */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-white">
          <div>
            {/* Tag */}
            {product.tag && (
              <span className="inline-block bg-foreground text-primary-foreground text-[9px] font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 shadow-xs">
                {product.tag}
              </span>
            )}

            {/* Title & Price */}
            <h2 className="font-sans font-extrabold text-xl sm:text-2xl text-foreground uppercase tracking-tight mb-2">
              {product.name}
            </h2>
            
            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-sans text-2xl font-black text-foreground">₹{product.price}</span>
              {product.original_price && (
                <span className="font-sans text-sm text-muted-foreground line-through">₹{product.original_price}</span>
              )}
              {product.discount && (
                <span className="text-[10px] font-sans font-bold text-[#8C5D35] bg-[#F7EFE8] px-2 py-0.5 rounded">
                  {product.discount}
                </span>
              )}
            </div>

            <div className="h-px bg-border/60 my-5" />

            {/* Colorways */}
            {product.product_variants.length > 1 && (
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-foreground">
                    Color: <span className="text-muted-foreground font-normal">{activeVariant.name}</span>
                  </span>
                </div>
                <div className="flex gap-2">
                  {product.product_variants.map((pv, i) => (
                    <button
                      key={pv.id}
                      onClick={() => {
                        setVarIdx(i);
                        setImgIdx(0);
                      }}
                      className={`w-8 h-8 rounded-full border transition-all ${
                        i === varIdx ? 'border-foreground ring-2 ring-foreground/30 scale-110' : 'border-border'
                      }`}
                      style={{ backgroundColor: pv.hex }}
                      title={pv.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-foreground">
                  Select Size: <span className="text-accent">{size}</span>
                </span>
                <span className="text-[10px] text-muted-foreground font-sans">Relaxed Drop Fit</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`py-2.5 text-xs font-sans font-bold tracking-wider rounded-xl border transition-all ${
                      s === size
                        ? 'bg-foreground text-primary-foreground border-foreground shadow-xs'
                        : 'bg-[#FAF8F5] text-foreground border-border/80 hover:border-foreground'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Fabric Specs */}
            <div className="bg-[#FAF8F5] p-3.5 rounded-2xl border border-border/80 text-[11px] font-sans text-muted-foreground space-y-1.5 mb-6">
              <div className="flex items-center gap-2 text-foreground font-bold">
                <span>✓ 380 GSM Heavyweight Organic Combed Cotton</span>
              </div>
              <div className="flex items-center gap-2">
                <span>✓ Reinforced Drop Shoulders &amp; Zero Shrinkage</span>
              </div>
            </div>
          </div>

          {/* Direct Order Button */}
          <button
            onClick={orderOnWhatsApp}
            className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center gap-2.5 py-4 rounded-2xl text-xs tracking-wider uppercase font-sans font-bold shadow-lg transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.243-1.214l-.252-.149-2.868.852.852-2.868-.149-.252A8 8 0 1112 20z"/>
            </svg>
            <span>Order via WhatsApp — ₹{product.price}</span>
          </button>

        </div>
      </div>
    </div>
  );
}
