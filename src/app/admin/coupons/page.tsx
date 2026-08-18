'use client';

import React, { useState } from 'react';

interface Coupon {
  id: string;
  code: string;
  type: 'percent' | 'flat';
  value: string;
  min_order: string;
  description: string;
  usage_count: number;
  is_active: boolean;
  expiry: string;
}

const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'c-1',
    code: 'DROP25',
    type: 'percent',
    value: '25% OFF',
    min_order: '₹2,499',
    description: 'Flat 25% Off on All Hoodies and Tailored Cargos',
    usage_count: 38,
    is_active: true,
    expiry: '2026-12-31',
  },
  {
    id: 'c-2',
    code: 'FLAT500',
    type: 'flat',
    value: '₹500 OFF',
    min_order: '₹2,999',
    description: 'Instant ₹500 discount on orders above ₹2,999',
    usage_count: 54,
    is_active: true,
    expiry: '2026-12-31',
  },
  {
    id: 'c-3',
    code: 'BUY2GET1',
    type: 'percent',
    value: 'Buy 2 Get 1',
    min_order: '₹2,998',
    description: 'Automated 33% bundle saving on 380 GSM Heavyweight Tees',
    usage_count: 82,
    is_active: true,
    expiry: '2026-12-31',
  },
];

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    code: '',
    type: 'percent' as 'percent' | 'flat',
    value: '',
    min_order: '',
    description: '',
  });
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const toggleActive = (id: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, is_active: !c.is_active } : c))
    );
    showToast('Promo coupon status updated');
  };

  const deleteCoupon = (id: string) => {
    if (!confirm('Delete this coupon code?')) return;
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    showToast('Coupon removed');
  };

  const createCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.code || !form.value) return;

    const newCoupon: Coupon = {
      id: `c-${Date.now()}`,
      code: form.code.toUpperCase().replace(/\s/g, ''),
      type: form.type,
      value: form.type === 'percent' ? `${form.value}% OFF` : `₹${form.value} OFF`,
      min_order: form.min_order ? `₹${form.min_order}` : 'No Minimum',
      description: form.description || 'Special store discount promotion',
      usage_count: 0,
      is_active: true,
      expiry: '2026-12-31',
    };

    setCoupons([newCoupon, ...coupons]);
    setModalOpen(false);
    setForm({ code: '', type: 'percent', value: '', min_order: '', description: '' });
    showToast(`Coupon ${newCoupon.code} created`);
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
            Promo Codes &amp; Campaign Offers
          </h1>
          <p className="text-white/40 text-xs mt-1">
            Create discount vouchers, bundle offers, and marquee sale tickers
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="bg-white text-[#0E1015] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/90 transition-all flex items-center gap-2 shadow-lg"
        >
          <span>+ Create Promo Code</span>
        </button>
      </div>

      {/* Coupons Table */}
      <div className="bg-[#141721] border border-white/8 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-white/70">
            <thead className="bg-[#10131B] border-b border-white/8 text-[10px] uppercase font-bold tracking-wider text-white/40">
              <tr>
                <th className="py-4 px-6">Coupon Code</th>
                <th className="py-4 px-4">Discount Value</th>
                <th className="py-4 px-4">Min. Spend</th>
                <th className="py-4 px-4">Description</th>
                <th className="py-4 px-4">Usage</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {coupons.map((c) => (
                <tr key={c.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-mono font-bold text-white text-xs">
                    <span className="bg-white/10 px-2.5 py-1 rounded border border-white/15">
                      {c.code}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-bold text-accent">{c.value}</td>
                  <td className="py-4 px-4 text-white/60">{c.min_order}</td>
                  <td className="py-4 px-4 text-white/50 max-w-xs truncate">{c.description}</td>
                  <td className="py-4 px-4 text-white/70 font-semibold">{c.usage_count} times</td>
                  <td className="py-4 px-4">
                    <button
                      onClick={() => toggleActive(c.id)}
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border transition-all ${
                        c.is_active
                          ? 'bg-green-500/15 text-green-300 border-green-500/30'
                          : 'bg-red-500/15 text-red-300 border-red-500/30'
                      }`}
                    >
                      {c.is_active ? 'Active' : 'Disabled'}
                    </button>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => deleteCoupon(c.id)}
                      className="text-red-400/60 hover:text-red-400 text-xs px-2 py-1 transition-colors"
                    >
                      ✕ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <form
            onSubmit={createCoupon}
            className="bg-[#141721] border border-white/10 rounded-3xl p-6 sm:p-8 w-full max-w-md space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/8 pb-3">
              <h2 className="text-white font-bold text-sm uppercase tracking-wider">
                Create New Promo Code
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
                  Coupon Code *
                </label>
                <input
                  type="text"
                  placeholder="e.g. DROP25 or SUMMER500"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  required
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs uppercase font-mono font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">
                    Discount Type
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value as 'percent' | 'flat' })}
                    className="w-full bg-[#10131B] border border-white/10 rounded-xl px-3 py-2.5 text-white text-xs cursor-pointer"
                  >
                    <option value="percent">Percentage (%)</option>
                    <option value="flat">Flat Amount (₹)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">
                    Value *
                  </label>
                  <input
                    type="text"
                    placeholder={form.type === 'percent' ? '25' : '500'}
                    value={form.value}
                    onChange={(e) => setForm({ ...form, value: e.target.value })}
                    required
                    className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">
                  Minimum Order Value (₹)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 2499"
                  value={form.min_order}
                  onChange={(e) => setForm({ ...form, min_order: e.target.value })}
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">
                  Description
                </label>
                <input
                  type="text"
                  placeholder="e.g. Flat 25% Off on New Season Streetwear"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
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
                Create Promo
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
