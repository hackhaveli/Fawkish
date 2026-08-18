'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { supabase, Category } from '@/lib/supabase';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    count: '10 Items',
    image: '/assets/images/black_oversized_tee.png',
    sort_order: 1,
    is_active: true,
  });
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadCategories = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await supabase.from('categories').select('*').order('sort_order', { ascending: true });
      setCategories((data as Category[]) || []);
    } catch (e) {
      console.error('Error fetching categories:', e);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const openCreate = () => {
    setEditId(null);
    setForm({
      name: '',
      count: '10 Items',
      image: '/assets/images/black_oversized_tee.png',
      sort_order: categories.length + 1,
      is_active: true,
    });
    setModalOpen(true);
  };

  const openEdit = (cat: Category) => {
    setEditId(cat.id);
    setForm({
      name: cat.name,
      count: cat.count || '10 Items',
      image: cat.image,
      sort_order: cat.sort_order,
      is_active: cat.is_active,
    });
    setModalOpen(true);
  };

  const saveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return;

    try {
      if (editId) {
        await supabase
          .from('categories')
          .update({
            name: form.name,
            count: form.count,
            image: form.image,
            sort_order: form.sort_order,
            is_active: form.is_active,
          })
          .eq('id', editId);
        setCategories((prev) =>
          prev.map((c) => (c.id === editId ? { ...c, ...form } : c))
        );
        showToast('Category updated');
      } else {
        const { data } = await supabase
          .from('categories')
          .insert({
            name: form.name,
            count: form.count,
            image: form.image,
            sort_order: form.sort_order,
            is_active: form.is_active,
          })
          .select()
          .single();
        if (data) setCategories((prev) => [...prev, data as Category]);
        showToast('Category created');
      }
      setModalOpen(false);
    } catch (e) {
      showToast('Error saving category');
      setModalOpen(false);
    }
  };

  const toggleActive = async (id: string, current: boolean) => {
    await supabase.from('categories').update({ is_active: !current }).eq('id', id);
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, is_active: !current } : c)));
    showToast(!current ? 'Category activated' : 'Category hidden');
  };

  const deleteCategory = async (id: string, name: string) => {
    if (!confirm(`Delete category "${name}"?`)) return;
    await supabase.from('categories').delete().eq('id', id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
    showToast('Category removed');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-[#1A1D27] border border-white/20 text-white text-xs px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2">
          <span className="text-green-400 font-bold">✓</span> {toast}
        </div>
      )}

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/8">
        <div>
          <h1 className="text-white text-2xl font-bold uppercase tracking-wide">
            Shop Categories &amp; Departments
          </h1>
          <p className="text-white/40 text-xs mt-1">
            {categories.length} live departments in database
          </p>
        </div>

        <button
          onClick={openCreate}
          className="bg-white text-[#0E1015] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/90 transition-all flex items-center gap-2 shadow-lg"
        >
          <span>+ Add Department</span>
        </button>
      </div>

      {/* Categories Grid Cards */}
      {loading ? (
        <div className="p-12 text-center text-white/30 text-xs">Loading database categories...</div>
      ) : categories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-[#141721] border border-white/8 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between group"
            >
              {/* Image Preview */}
              <div className="relative aspect-[4/3] bg-[#10131B] overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-3 inset-x-4 flex items-center justify-between z-10">
                  <span className="text-white font-bold text-sm leading-tight">{cat.name}</span>
                  <span className="text-accent text-[10px] uppercase font-bold tracking-wider">{cat.count}</span>
                </div>
              </div>

              {/* Actions Bar */}
              <div className="p-4 bg-[#141721] flex items-center justify-between border-t border-white/5">
                <button
                  onClick={() => toggleActive(cat.id, cat.is_active)}
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border transition-all ${
                    cat.is_active
                      ? 'bg-green-500/15 text-green-300 border-green-500/30'
                      : 'bg-red-500/15 text-red-300 border-red-500/30'
                  }`}
                >
                  {cat.is_active ? 'Active' : 'Hidden'}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEdit(cat)}
                    className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteCategory(cat.id, cat.name)}
                    className="text-red-400/60 hover:text-red-400 text-xs px-2 py-1 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-[#141721] rounded-3xl border border-white/5">
          <p className="text-white/40 text-xs">No categories created yet in database. Click "+ Add Department" to create one.</p>
        </div>
      )}

      {/* Category Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <form
            onSubmit={saveCategory}
            className="bg-[#141721] border border-white/10 rounded-3xl p-6 sm:p-8 w-full max-w-md space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/8 pb-3">
              <h2 className="text-white font-bold text-sm uppercase tracking-wider">
                {editId ? 'Edit Department' : 'Create Department'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-white/40 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">
                  Department Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Oversized Tees"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">
                  Count Label
                </label>
                <input
                  type="text"
                  placeholder="e.g. 14 Items"
                  value={form.count}
                  onChange={(e) => setForm({ ...form, count: e.target.value })}
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">
                  Cover Image URL
                </label>
                <input
                  type="text"
                  placeholder="/assets/images/... or https://..."
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/8">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-white/40 hover:text-white text-xs font-bold uppercase px-4 py-2"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-white text-[#0E1015] px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/90 transition-colors"
              >
                Save Category
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
