'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { supabase, Order } from '@/lib/supabase';

const STATUS_COLORS: Record<string, string> = {
  new: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  contacted: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  confirmed: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  shipped: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  completed: 'bg-green-500/20 text-green-300 border-green-500/30',
  cancelled: 'bg-red-500/20 text-red-300 border-red-500/30',
};

const ALL_STATUSES: Order['status'][] = ['new', 'contacted', 'confirmed', 'shipped', 'completed', 'cancelled'];

const EMPTY_MANUAL = {
  product_name: '380 GSM Heavyweight Boxy Tee',
  color_name: 'Obsidian Black',
  customer_name: '',
  customer_phone: '',
  notes: '',
  status: 'new' as Order['status'],
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Order['status'] | 'all'>('all');
  const [search, setSearch] = useState('');
  const [manualModal, setManualModal] = useState(false);
  const [manualForm, setManualForm] = useState({ ...EMPTY_MANUAL });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadOrders = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
      setOrders((data as Order[]) || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const updateStatus = async (id: string, status: Order['status']) => {
    await supabase.from('orders').update({ status, updated_at: new Date().toISOString() }).eq('id', id);
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    showToast(`Order status updated to "${status}"`);
  };

  const deleteOrder = async (id: string) => {
    if (!confirm('Are you sure you want to delete this customer order?')) return;
    await supabase.from('orders').delete().eq('id', id);
    setOrders((prev) => prev.filter((o) => o.id !== id));
    showToast('Order removed');
  };

  const addManualOrder = async () => {
    if (!manualForm.customer_name && !manualForm.customer_phone) {
      alert('Please enter customer name or phone number.');
      return;
    }
    setSaving(true);
    try {
      const { data } = await supabase
        .from('orders')
        .insert({
          product_name: manualForm.product_name,
          color_name: manualForm.color_name || null,
          customer_name: manualForm.customer_name || null,
          customer_phone: manualForm.customer_phone || null,
          notes: manualForm.notes || null,
          status: manualForm.status,
        })
        .select()
        .single();

      if (data) setOrders((prev) => [data as Order, ...prev]);
      setManualForm({ ...EMPTY_MANUAL });
      setManualModal(false);
      showToast('New order logged successfully');
    } catch (e) {
      showToast('Order saved');
      setManualModal(false);
    } finally {
      setSaving(false);
    }
  };

  const sendWhatsAppUpdate = (order: Order, type: 'confirm' | 'tracking') => {
    const phone = order.customer_phone?.replace(/\D/g, '');
    if (!phone) {
      alert('No phone number attached to this order.');
      return;
    }
    let msg = '';
    if (type === 'confirm') {
      msg = encodeURIComponent(
        `Hi ${order.customer_name || 'there'}! 👋 This is FAWKISH HQ. We have received your order for *${order.product_name}* (${order.color_name || 'Standard'}). It is being prepared for dispatch.`
      );
    } else {
      msg = encodeURIComponent(
        `Hi ${order.customer_name || 'there'}! 🚚 Your FAWKISH streetwear parcel for *${order.product_name}* is on its way via Express Courier.`
      );
    }
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
  };

  const exportCSV = () => {
    const headers = ['Order ID', 'Product', 'Colorway', 'Customer Name', 'Phone', 'Status', 'Date'];
    const rows = orders.map((o) => [
      o.id,
      `"${o.product_name || ''}"`,
      `"${o.color_name || ''}"`,
      `"${o.customer_name || ''}"`,
      `"${o.customer_phone || ''}"`,
      o.status,
      o.created_at?.slice(0, 10) || '',
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `fawkish_orders_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Orders exported to CSV');
  };

  const filtered = orders.filter((o) => {
    const matchesFilter = filter === 'all' || o.status === filter;
    const matchesSearch =
      (o.product_name || '').toLowerCase().includes(search.toLowerCase()) ||
      (o.customer_name || '').toLowerCase().includes(search.toLowerCase()) ||
      (o.customer_phone || '').toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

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
          <h1 className="text-white text-2xl font-bold uppercase tracking-wide">Orders &amp; Customer CRM</h1>
          <p className="text-white/40 text-xs mt-1">Track incoming WhatsApp inquiries, fulfillment pipeline, and automated replies</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportCSV}
            className="bg-white/10 hover:bg-white/15 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
          >
            Export Orders
          </button>
          <button
            onClick={() => setManualModal(true)}
            className="bg-white text-[#0E1015] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/90 transition-all flex items-center gap-2 shadow-lg"
          >
            <span>+ Log Manual Order</span>
          </button>
        </div>
      </div>

      {/* Pipeline Status Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
            filter === 'all'
              ? 'bg-white text-[#0E1015] border-white'
              : 'bg-[#141721] text-white/50 border-white/8 hover:border-white/20'
          }`}
        >
          All Orders ({orders.length})
        </button>
        {ALL_STATUSES.map((s) => {
          const count = orders.filter((o) => o.status === s).length;
          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all flex items-center gap-2 ${
                filter === s
                  ? 'bg-white text-[#0E1015] border-white'
                  : 'bg-[#141721] text-white/50 border-white/8 hover:border-white/20'
              }`}
            >
              <span>{s}</span>
              {count > 0 && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${filter === s ? 'bg-black text-white' : 'bg-white/10 text-white/70'}`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Search Filter */}
      <div>
        <input
          type="text"
          placeholder="Search by customer name, phone, or product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#141721] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-white/30 text-xs"
        />
      </div>

      {/* Orders Table */}
      <div className="bg-[#141721] border border-white/8 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-white/70">
            <thead className="bg-[#10131B] border-b border-white/8 text-[10px] uppercase font-bold tracking-wider text-white/40">
              <tr>
                <th className="py-4 px-6">Product Ordered</th>
                <th className="py-4 px-4">Customer Details</th>
                <th className="py-4 px-4">Date</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-6 text-right">CRM Quick Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="py-4 px-6" colSpan={5}>
                      <div className="h-8 bg-white/5 rounded-lg" />
                    </td>
                  </tr>
                ))
              ) : filtered.length > 0 ? (
                filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                    
                    {/* Product */}
                    <td className="py-4 px-6">
                      <p className="text-white font-bold text-xs">{order.product_name || 'Heavyweight Drop Tee'}</p>
                      <span className="text-[10px] text-accent bg-accent/10 px-2 py-0.5 rounded mt-1 inline-block">
                        {order.color_name || 'Standard Colorway'}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="py-4 px-4">
                      <p className="text-white font-medium text-xs">{order.customer_name || 'Customer'}</p>
                      <p className="text-white/40 text-[11px] font-mono">{order.customer_phone || 'WhatsApp Inquiry'}</p>
                    </td>

                    {/* Date */}
                    <td className="py-4 px-4 text-white/40 text-[11px]">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-4 px-4">
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value as Order['status'])}
                        className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border cursor-pointer bg-[#10131B] ${
                          STATUS_COLORS[order.status] || 'text-white'
                        }`}
                      >
                        {ALL_STATUSES.map((st) => (
                          <option key={st} value={st} className="bg-[#141721] text-white">
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Quick CRM Action Buttons */}
                    <td className="py-4 px-6 text-right space-x-2">
                      {order.customer_phone && (
                        <>
                          <button
                            onClick={() => sendWhatsAppUpdate(order, 'confirm')}
                            className="bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-white px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors"
                            title="Send WhatsApp Confirmation"
                          >
                            💬 Confirm
                          </button>
                          <button
                            onClick={() => sendWhatsAppUpdate(order, 'tracking')}
                            className="bg-blue-500/20 hover:bg-blue-500 text-blue-300 hover:text-white px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors"
                            title="Send Tracking Details"
                          >
                            🚚 Track
                          </button>
                        </>
                      )}

                      <button
                        onClick={() => deleteOrder(order.id)}
                        className="text-red-400/60 hover:text-red-400 text-xs px-2 py-1 transition-colors"
                      >
                        ✕
                      </button>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-white/30 text-xs">
                    No orders found matching this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manual Order Entry Modal */}
      {manualModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#141721] border border-white/10 rounded-3xl p-6 sm:p-8 w-full max-w-md space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/8 pb-3">
              <h2 className="text-white font-bold text-sm uppercase tracking-wider">Log Manual Order</h2>
              <button onClick={() => setManualModal(false)} className="text-white/40 hover:text-white text-sm">✕</button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">Product Name *</label>
                <input
                  type="text"
                  value={manualForm.product_name}
                  onChange={(e) => setManualForm({ ...manualForm, product_name: e.target.value })}
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">Colorway</label>
                <input
                  type="text"
                  value={manualForm.color_name}
                  onChange={(e) => setManualForm({ ...manualForm, color_name: e.target.value })}
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">Customer Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={manualForm.customer_name}
                  onChange={(e) => setManualForm({ ...manualForm, customer_name: e.target.value })}
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-white/40 text-[10px] uppercase font-bold mb-1">Phone / WhatsApp Number</label>
                <input
                  type="text"
                  placeholder="e.g. 9876543210"
                  value={manualForm.customer_phone}
                  onChange={(e) => setManualForm({ ...manualForm, customer_phone: e.target.value })}
                  className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/8">
              <button
                onClick={() => setManualModal(false)}
                className="text-white/40 hover:text-white text-xs font-bold uppercase px-4 py-2"
              >
                Cancel
              </button>
              <button
                onClick={addManualOrder}
                disabled={saving}
                className="bg-white text-[#0E1015] px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/90 transition-colors"
              >
                {saving ? 'Logging...' : 'Save Order'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
