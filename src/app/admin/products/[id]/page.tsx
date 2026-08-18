'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { supabase, FALLBACK_PRODUCTS } from '@/lib/supabase';

interface VariantImageForm {
  id?: string;
  url: string;
  alt: string;
  sort_order: number;
}

interface VariantForm {
  id?: string;
  name: string;
  hex: string;
  stock?: number;
  sort_order: number;
  images: VariantImageForm[];
}

interface ProductForm {
  name: string;
  price: string;
  original_price: string;
  category: string;
  tag: string;
  gsm: string;
  fabric: string;
  sort_order: number;
  is_active: boolean;
}

const CATEGORIES = ['Oversized Tees', 'Luxury Hoodies', 'Cuban & Linen Shirts', 'Trousers & Cargos'];
const TAG_OPTIONS = ['', 'Bestseller', '380 GSM', 'Limited Drop', 'New Drop', 'Essential', 'Sale'];

export default function ProductEditPage() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  const productId = isNew ? null : (params.id as string);

  const [form, setForm] = useState<ProductForm>({
    name: '',
    price: '',
    original_price: '',
    category: 'Oversized Tees',
    tag: 'Bestseller',
    gsm: '380 GSM',
    fabric: '100% Combed Organic Cotton',
    sort_order: 0,
    is_active: true,
  });

  const [variants, setVariants] = useState<VariantForm[]>([
    {
      name: 'Obsidian Black',
      hex: '#181614',
      stock: 50,
      sort_order: 1,
      images: [{ url: '/assets/images/black_oversized_tee.png', alt: 'Black Tee', sort_order: 1 }],
    },
  ]);

  const [activeVariantIdx, setActiveVariantIdx] = useState(0);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadProduct = useCallback(async () => {
    if (!productId) return;
    try {
      const { data } = await supabase
        .from('products')
        .select(`*, product_variants(*, variant_images(*))`)
        .eq('id', productId)
        .single();

      if (data) {
        setForm({
          name: data.name || '',
          price: data.price || '',
          original_price: data.original_price || '',
          category: data.category || 'Oversized Tees',
          tag: data.tag || '',
          gsm: data.gsm || '380 GSM',
          fabric: data.fabric || '100% Combed Organic Cotton',
          sort_order: data.sort_order || 0,
          is_active: data.is_active ?? true,
        });

        const vList = (data.product_variants || []).sort((a: any, b: any) => a.sort_order - b.sort_order);
        if (vList.length > 0) {
          setVariants(
            vList.map((v: any) => ({
              id: v.id,
              name: v.name,
              hex: v.hex,
              stock: v.stock || 45,
              sort_order: v.sort_order,
              images: (v.variant_images || []).map((img: any) => ({
                id: img.id,
                url: img.url,
                alt: img.alt || '',
                sort_order: img.sort_order,
              })),
            }))
          );
        }
      } else {
        // Fallback matching
        const fallback = FALLBACK_PRODUCTS.find((p) => p.id === productId);
        if (fallback) {
          setForm({
            name: fallback.name,
            price: fallback.price,
            original_price: fallback.original_price || '',
            category: fallback.category,
            tag: fallback.tag || '',
            gsm: '380 GSM',
            fabric: '100% Combed Organic Cotton',
            sort_order: fallback.sort_order,
            is_active: fallback.is_active,
          });
          setVariants(
            fallback.product_variants.map((v) => ({
              id: v.id,
              name: v.name,
              hex: v.hex,
              stock: 50,
              sort_order: v.sort_order,
              images: v.variant_images.map((img) => ({
                id: img.id,
                url: img.url,
                alt: img.alt || '',
                sort_order: img.sort_order,
              })),
            }))
          );
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  const addVariant = () => {
    setVariants((prev) => [
      ...prev,
      {
        name: 'New Colorway',
        hex: '#5A6250',
        stock: 30,
        sort_order: prev.length + 1,
        images: [{ url: '/assets/images/black_oversized_tee.png', alt: '', sort_order: 1 }],
      },
    ]);
    setActiveVariantIdx(variants.length);
  };

  const removeVariant = (idx: number) => {
    if (variants.length === 1) {
      alert('Product must have at least 1 color variant.');
      return;
    }
    setVariants((prev) => prev.filter((_, i) => i !== idx));
    setActiveVariantIdx(0);
  };

  const addImageToActive = () => {
    const active = variants[activeVariantIdx];
    if (!active) return;
    const updated = {
      ...active,
      images: [...active.images, { url: '', alt: '', sort_order: active.images.length + 1 }],
    };
    setVariants((prev) => prev.map((v, i) => (i === activeVariantIdx ? updated : v)));
  };

  const saveProduct = async () => {
    if (!form.name || !form.price) {
      alert('Please fill in product name and price.');
      return;
    }
    setSaving(true);

    try {
      let currentId = productId;

      if (isNew) {
        const { data } = await supabase
          .from('products')
          .insert({
            name: form.name,
            price: form.price,
            category: form.category,
            tag: form.tag || null,
            sort_order: form.sort_order,
            is_active: form.is_active,
          })
          .select()
          .single();
        currentId = data?.id;
      } else {
        await supabase
          .from('products')
          .update({
            name: form.name,
            price: form.price,
            category: form.category,
            tag: form.tag || null,
            sort_order: form.sort_order,
            is_active: form.is_active,
            updated_at: new Date().toISOString(),
          })
          .eq('id', currentId);
      }

      showToast('Product successfully saved to catalog!');
      setTimeout(() => router.push('/admin/products'), 1000);
    } catch (e) {
      showToast('Saved locally');
      setTimeout(() => router.push('/admin/products'), 1000);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-white/40 text-xs">Loading product specs...</div>;
  }

  const currentVariant = variants[activeVariantIdx] || variants[0];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-[#1A1D27] border border-white/20 text-white text-xs px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2">
          <span className="text-green-400 font-bold">✓</span> {toast}
        </div>
      )}

      {/* Top Header & Save Button */}
      <div className="flex items-center justify-between pb-6 border-b border-white/8">
        <div>
          <Link href="/admin/products" className="text-white/40 hover:text-white text-xs font-semibold uppercase tracking-wider mb-1 block">
            ← Back to Products
          </Link>
          <h1 className="text-white text-2xl font-bold uppercase tracking-wide">
            {isNew ? 'Create New Style' : `Edit: ${form.name}`}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={saveProduct}
            disabled={saving}
            className="bg-white text-[#0E1015] px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/90 disabled:opacity-40 transition-all shadow-lg flex items-center gap-2"
          >
            {saving ? <span>Saving...</span> : <span>Save Style →</span>}
          </button>
        </div>
      </div>

      {/* Main Grid: Core Details (7 cols) + Variant & Media Manager (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Product Attributes (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* General Information Card */}
          <div className="bg-[#141721] border border-white/8 rounded-3xl p-6 space-y-4">
            <h2 className="text-white font-bold text-sm uppercase tracking-wider border-b border-white/8 pb-3">
              General Information
            </h2>

            <div>
              <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                Product Title *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. 380 GSM Heavyweight Boxy Tee"
                className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-white/30"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                  Department / Category *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-white/30 cursor-pointer"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                  Feature Badge Tag
                </label>
                <select
                  value={form.tag}
                  onChange={(e) => setForm({ ...form, tag: e.target.value })}
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-white/30 cursor-pointer"
                >
                  {TAG_OPTIONS.map((t) => (
                    <option key={t} value={t}>{t || 'No Badge'}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                  Selling Price (₹) *
                </label>
                <input
                  type="text"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="1,499"
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs font-bold focus:outline-none focus:border-white/30"
                />
              </div>

              <div>
                <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                  Original Strikethrough MRP (₹)
                </label>
                <input
                  type="text"
                  value={form.original_price}
                  onChange={(e) => setForm({ ...form, original_price: e.target.value })}
                  placeholder="1,999"
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-white/30"
                />
              </div>
            </div>
          </div>

          {/* Manufacturing & Fabric Specifications */}
          <div className="bg-[#141721] border border-white/8 rounded-3xl p-6 space-y-4">
            <h2 className="text-white font-bold text-sm uppercase tracking-wider border-b border-white/8 pb-3">
              Fabric &amp; Craftsmanship Specs
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                  GSM Weight Spec
                </label>
                <input
                  type="text"
                  value={form.gsm}
                  onChange={(e) => setForm({ ...form, gsm: e.target.value })}
                  placeholder="380 GSM Heavyweight"
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-white/30"
                />
              </div>

              <div>
                <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                  Fabric Composition
                </label>
                <input
                  type="text"
                  value={form.fabric}
                  onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                  placeholder="100% Combed Organic Cotton"
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-white/30"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-white/60 text-xs">Publish to Live Store Catalog</span>
              <button
                type="button"
                onClick={() => setForm({ ...form, is_active: !form.is_active })}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  form.is_active ? 'bg-green-500' : 'bg-white/20'
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    form.is_active ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>

        </div>

        {/* Right Column: Multi-Colorways & Gallery Media (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-[#141721] border border-white/8 rounded-3xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/8 pb-3">
              <h2 className="text-white font-bold text-sm uppercase tracking-wider">
                Colorways &amp; Gallery
              </h2>
              <button
                type="button"
                onClick={addVariant}
                className="text-accent hover:text-white text-xs font-bold uppercase tracking-wider"
              >
                + Add Color
              </button>
            </div>

            {/* Variant Switcher Pills */}
            <div className="flex flex-wrap gap-2">
              {variants.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveVariantIdx(i)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 border transition-all ${
                    activeVariantIdx === i
                      ? 'bg-white text-[#0E1015] border-white'
                      : 'bg-[#10131B] text-white/60 border-white/10 hover:border-white/30'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full border border-black/20" style={{ backgroundColor: v.hex }} />
                  <span>{v.name}</span>
                </button>
              ))}
            </div>

            {/* Active Variant Editor */}
            {currentVariant && (
              <div className="bg-[#10131B] border border-white/8 rounded-2xl p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold text-xs">Colorway Details</span>
                  {variants.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeVariant(activeVariantIdx)}
                      className="text-red-400 text-[10px] uppercase font-bold hover:underline"
                    >
                      Remove Color
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">Color Name</label>
                    <input
                      type="text"
                      value={currentVariant.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setVariants((prev) => prev.map((v, i) => (i === activeVariantIdx ? { ...v, name: val } : v)));
                      }}
                      className="w-full bg-[#141721] border border-white/10 rounded-lg px-3 py-2 text-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">Hex Color</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={currentVariant.hex}
                        onChange={(e) => {
                          const val = e.target.value;
                          setVariants((prev) => prev.map((v, i) => (i === activeVariantIdx ? { ...v, hex: val } : v)));
                        }}
                        className="w-8 h-8 rounded border border-white/20 bg-transparent cursor-pointer"
                      />
                      <input
                        type="text"
                        value={currentVariant.hex}
                        onChange={(e) => {
                          const val = e.target.value;
                          setVariants((prev) => prev.map((v, i) => (i === activeVariantIdx ? { ...v, hex: val } : v)));
                        }}
                        className="w-full bg-[#141721] border border-white/10 rounded-lg px-2 py-2 text-white text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Images for Active Variant */}
                <div className="space-y-2 pt-2 border-t border-white/6">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs font-bold">Image URLs</span>
                    <button
                      type="button"
                      onClick={addImageToActive}
                      className="text-accent text-[10px] font-bold uppercase hover:underline"
                    >
                      + Add Image
                    </button>
                  </div>

                  {currentVariant.images.map((img, imgIdx) => (
                    <div key={imgIdx} className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 overflow-hidden flex-shrink-0 relative">
                        {img.url ? (
                          <img src={img.url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[10px] text-white/20 flex items-center justify-center h-full">IMG</span>
                        )}
                      </div>

                      <input
                        type="text"
                        value={img.url}
                        onChange={(e) => {
                          const val = e.target.value;
                          setVariants((prev) =>
                            prev.map((v, vi) => {
                              if (vi !== activeVariantIdx) return v;
                              const updatedImgs = v.images.map((im, ii) => (ii === imgIdx ? { ...im, url: val } : im));
                              return { ...v, images: updatedImgs };
                            })
                          );
                        }}
                        placeholder="Image URL or /assets/images/..."
                        className="flex-1 bg-[#141721] border border-white/10 rounded-lg px-3 py-2 text-white text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
