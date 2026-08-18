'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { supabase, Testimonial } from '@/lib/supabase';

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    location: '',
    rating: 5,
    text: '',
    product_ref: '380 GSM Heavyweight Boxy Tee',
    is_active: true,
  });
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadTestimonials = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await supabase.from('testimonials').select('*').order('sort_order', { ascending: true });
      setTestimonials((data as Testimonial[]) || []);
    } catch (e) {
      console.error('Error loading testimonials:', e);
      setTestimonials([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTestimonials();
  }, [loadTestimonials]);

  const openCreate = () => {
    setEditId(null);
    setForm({
      name: '',
      location: 'Mumbai',
      rating: 5,
      text: '',
      product_ref: '380 GSM Heavyweight Boxy Tee',
      is_active: true,
    });
    setModalOpen(true);
  };

  const saveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.text) return;

    try {
      if (editId) {
        await supabase
          .from('testimonials')
          .update({
            name: form.name,
            location: form.location,
            rating: form.rating,
            text: form.text,
            product_ref: form.product_ref,
            is_active: form.is_active,
          })
          .eq('id', editId);
        setTestimonials((prev) =>
          prev.map((t) => (t.id === editId ? { ...t, ...form } : t))
        );
        showToast('Review updated');
      } else {
        const { data } = await supabase
          .from('testimonials')
          .insert({
            name: form.name,
            location: form.location,
            rating: form.rating,
            text: form.text,
            product_ref: form.product_ref,
            sort_order: testimonials.length + 1,
            is_active: form.is_active,
          })
          .select()
          .single();
        if (data) setTestimonials((prev) => [...prev, data as Testimonial]);
        showToast('Review added');
      }
      setModalOpen(false);
    } catch (e) {
      showToast('Error saving review');
      setModalOpen(false);
    }
  };

  const toggleActive = async (id: string, current: boolean) => {
    await supabase.from('testimonials').update({ is_active: !current }).eq('id', id);
    setTestimonials((prev) => prev.map((t) => (t.id === id ? { ...t, is_active: !current } : t)));
    showToast(!current ? 'Review published' : 'Review hidden');
  };

  const deleteTestimonial = async (id: string) => {
    if (!confirm('Delete this customer review?')) return;
    await supabase.from('testimonials').delete().eq('id', id);
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    showToast('Review removed');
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
            Customer Reviews &amp; Testimonials
          </h1>
          <p className="text-white/40 text-xs mt-1">
            {testimonials.length} reviews recorded in database
          </p>
        </div>

        <button
          onClick={openCreate}
          className="bg-white text-[#0E1015] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/90 transition-all flex items-center gap-2 shadow-lg"
        >
          <span>+ Add Customer Review</span>
        </button>
      </div>

      {/* Reviews Grid */}
      {loading ? (
        <div className="p-12 text-center text-white/30 text-xs">Loading database reviews...</div>
      ) : testimonials.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-[#141721] border border-white/8 rounded-3xl p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white text-sm">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">{t.name}</p>
                      <p className="text-white/40 text-[11px]">{t.location || 'Verified Buyer'}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-amber-400 text-xs">
                    {'★'.repeat(t.rating)}
                  </div>
                </div>

                <p className="text-white/70 text-xs leading-relaxed italic mb-4">
                  "{t.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] text-accent font-semibold bg-accent/10 px-2 py-0.5 rounded">
                  {t.product_ref || '380 GSM Heavyweight'}
                </span>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleActive(t.id, t.is_active)}
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border transition-all ${
                      t.is_active
                        ? 'bg-green-500/15 text-green-300 border-green-500/30'
                        : 'bg-red-500/15 text-red-300 border-red-500/30'
                    }`}
                  >
                    {t.is_active ? 'Live' : 'Hidden'}
                  </button>

                  <button
                    onClick={() => deleteTestimonial(t.id)}
                    className="text-red-400/60 hover:text-red-400 text-xs transition-colors"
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
          <p className="text-white/40 text-xs">No customer reviews in database yet. Click "+ Add Customer Review" to publish one.</p>
        </div>
      )}

      {/* Review Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <form
            onSubmit={saveTestimonial}
            className="bg-[#141721] border border-white/10 rounded-3xl p-6 sm:p-8 w-full max-w-md space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/8 pb-3">
              <h2 className="text-white font-bold text-sm uppercase tracking-wider">
                Add Customer Review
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
                  Customer Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Arjun Kapoor"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">
                    City / Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mumbai"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">
                    Rating (Stars)
                  </label>
                  <select
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                    className="w-full bg-[#10131B] border border-white/10 rounded-xl px-3 py-2.5 text-white text-xs"
                  >
                    <option value={5}>★★★★★ (5 Stars)</option>
                    <option value={4}>★★★★☆ (4 Stars)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">
                  Product Purchased
                </label>
                <input
                  type="text"
                  placeholder="e.g. 380 GSM Heavyweight Boxy Tee"
                  value={form.product_ref}
                  onChange={(e) => setForm({ ...form, product_ref: e.target.value })}
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">
                  Review Text *
                </label>
                <textarea
                  rows={3}
                  placeholder="Write the customer's quote..."
                  value={form.text}
                  onChange={(e) => setForm({ ...form, text: e.target.value })}
                  required
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs leading-relaxed resize-none"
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
                Save Review
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
