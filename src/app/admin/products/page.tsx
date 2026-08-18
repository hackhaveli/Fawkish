'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { supabase, Product } from '@/lib/supabase';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await supabase
        .from('products')
        .select(`*, product_variants(*, variant_images(*))`)
        .order('sort_order', { ascending: true });

      setProducts((data as Product[]) || []);
    } catch (e) {
      console.error('Error loading products:', e);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const toggleActive = async (id: string, current: boolean) => {
    await supabase.from('products').update({ is_active: !current }).eq('id', id);
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, is_active: !current } : p)));
    showToast(!current ? 'Product published to store' : 'Product hidden from live site');
  };

  const deleteProduct = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;
    await supabase.from('products').delete().eq('id', id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product deleted');
  };

  const exportCSV = () => {
    if (products.length === 0) {
      alert('No products to export.');
      return;
    }
    const headers = ['ID', 'Name', 'Price', 'Category', 'Tag', 'Variants', 'Status'];
    const rows = products.map((p) => [
      p.id,
      `"${p.name}"`,
      p.price,
      `"${p.category}"`,
      p.tag || '',
      p.product_variants?.length || 1,
      p.is_active ? 'Active' : 'Inactive',
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `fawkish_catalog_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Catalog exported to CSV');
  };

  const filtered = products.filter((p) => {
    const matchesSearch =
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      categoryFilter === 'all' || p.category?.toLowerCase() === categoryFilter.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-[#1A1D27] border border-white/20 text-white text-xs px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2">
          <span className="text-green-400 font-bold">✓</span> {toast}
        </div>
      )}

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/8">
        <div>
          <h1 className="text-white text-2xl font-bold uppercase tracking-wide">Products &amp; Inventory</h1>
          <p className="text-white/40 text-xs mt-1">{products.length} live products in database</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportCSV}
            className="bg-white/10 hover:bg-white/15 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
          >
            Export CSV
          </button>
          <Link
            href="/admin/products/new"
            className="bg-white text-[#0E1015] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/90 transition-all flex items-center gap-2 shadow-lg"
          >
            <span>+ Add Product</span>
          </Link>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-8 relative">
          <input
            type="text"
            placeholder="Search products by title or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#141721] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-white/30 text-xs font-sans"
          />
        </div>

        <div className="sm:col-span-4">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full bg-[#141721] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 text-xs font-sans cursor-pointer"
          >
            <option value="all">All Departments</option>
            <option value="Oversized Tees">Oversized Tees</option>
            <option value="Luxury Hoodies">Luxury Hoodies</option>
            <option value="Cuban & Linen Shirts">Cuban &amp; Linen Shirts</option>
            <option value="Trousers & Cargos">Trousers &amp; Cargos</option>
          </select>
        </div>
      </div>

      {/* Products Table Card */}
      <div className="bg-[#141721] border border-white/8 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-white/70">
            <thead className="bg-[#10131B] border-b border-white/8 text-[10px] uppercase font-bold tracking-wider text-white/40">
              <tr>
                <th className="py-4 px-6">Product</th>
                <th className="py-4 px-4">Category</th>
                <th className="py-4 px-4">Price</th>
                <th className="py-4 px-4">Variants</th>
                <th className="py-4 px-4">Tag</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="py-4 px-6" colSpan={7}>
                      <div className="h-8 bg-white/5 rounded-lg" />
                    </td>
                  </tr>
                ))
              ) : filtered.length > 0 ? (
                filtered.map((p) => {
                  const img = p.product_variants?.[0]?.variant_images?.[0]?.url || '/assets/images/black_oversized_tee.png';
                  return (
                    <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                      {/* Product Name & Thumbnail */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-14 rounded-xl bg-white/5 overflow-hidden flex-shrink-0 border border-white/10 relative">
                            <img src={img} alt="" className="w-full h-full object-cover object-top" />
                          </div>
                          <div>
                            <p className="text-white font-bold text-xs line-clamp-1">{p.name}</p>
                            <p className="text-white/30 text-[10px]">ID: {p.id.slice(0, 8)}</p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-4 px-4 font-medium text-white/60">
                        {p.category}
                      </td>

                      {/* Price */}
                      <td className="py-4 px-4">
                        <span className="text-white font-bold">₹{p.price}</span>
                        {p.original_price && (
                          <span className="text-[10px] text-white/30 line-through ml-1.5">₹{p.original_price}</span>
                        )}
                      </td>

                      {/* Variants & Swatches */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-1">
                          {p.product_variants?.map((v) => (
                            <span
                              key={v.id}
                              className="w-3.5 h-3.5 rounded-full border border-white/20"
                              style={{ backgroundColor: v.hex }}
                              title={v.name}
                            />
                          ))}
                          <span className="text-[10px] text-white/40 ml-1">
                            {p.product_variants?.length || 1}
                          </span>
                        </div>
                      </td>

                      {/* Tag */}
                      <td className="py-4 px-4">
                        {p.tag ? (
                          <span className="bg-white/10 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                            {p.tag}
                          </span>
                        ) : (
                          <span className="text-white/20">—</span>
                        )}
                      </td>

                      {/* Active Status Toggle */}
                      <td className="py-4 px-4">
                        <button
                          onClick={() => toggleActive(p.id, p.is_active)}
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border transition-all ${
                            p.is_active
                              ? 'bg-green-500/15 text-green-300 border-green-500/30 hover:bg-green-500/25'
                              : 'bg-red-500/15 text-red-300 border-red-500/30 hover:bg-red-500/25'
                          }`}
                        >
                          {p.is_active ? 'Live' : 'Hidden'}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right space-x-2">
                        <Link
                          href={`/admin/products/${p.id}`}
                          className="inline-block bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => deleteProduct(p.id, p.name)}
                          className="bg-red-500/10 hover:bg-red-500/20 text-red-400 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-white/30 text-xs">
                    No products found in database. Click "+ Add Product" above to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
