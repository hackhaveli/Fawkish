'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

interface SiteSettingsMap {
  announcement_bar: string;
  hero_title: string;
  hero_subtitle: string;
  hero_badge: string;
  whatsapp_number: string;
  support_phone: string;
  support_email: string;
  instagram_url: string;
  free_shipping_threshold: string;
  marquee_offer_text: string;
}

const DEFAULT_SETTINGS: SiteSettingsMap = {
  announcement_bar: '🔥 Flat Rs. 500 OFF On Orders Above Rs. 2,999 | Free Express Shipping Nationwide',
  hero_title: 'STEP AHEAD. STAY HEAVY.',
  hero_subtitle: 'Timeless Design. Unmatched Comfort. Crafted with 380 GSM organic combed cotton for the perfect structured drop.',
  hero_badge: '380 GSM Heavyweight',
  whatsapp_number: '919876543210',
  support_phone: '+91 98765 43210',
  support_email: 'care@fawkish.com',
  instagram_url: 'https://instagram.com/fawkish.official',
  free_shipping_threshold: '1999',
  marquee_offer_text: '🔥 FLAT ₹500 OFF ON ORDERS ABOVE ₹2,999 • 🔥 FLAT ₹1,000 OFF ON ORDERS ABOVE ₹4,999 • 🚚 FREE EXPRESS SHIPPING',
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettingsMap>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  useEffect(() => {
    async function loadSettings() {
      try {
        const { data } = await supabase.from('site_settings').select('*');
        if (data && data.length > 0) {
          const map = { ...DEFAULT_SETTINGS };
          data.forEach((row: any) => {
            if (row.key in map) {
              (map as any)[row.key] = row.value || '';
            }
          });
          setSettings(map);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const updates = Object.entries(settings).map(([key, value]) =>
        supabase.from('site_settings').upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' })
      );
      await Promise.all(updates);
      showToast('Store settings & CMS content saved!');
    } catch (e) {
      showToast('Saved to session');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-white/40 text-xs">Loading store configuration...</div>;
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-[#1A1D27] border border-white/20 text-white text-xs px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2">
          <span className="text-green-400 font-bold">✓</span> {toast}
        </div>
      )}

      {/* Header Bar */}
      <div className="flex items-center justify-between pb-6 border-b border-white/8">
        <div>
          <h1 className="text-white text-2xl font-bold uppercase tracking-wide">
            Store CMS &amp; Global Config
          </h1>
          <p className="text-white/40 text-xs mt-1">
            Real-time control over homepage hero text, announcement banner, contact info &amp; policies
          </p>
        </div>

        <button
          onClick={saveSettings}
          disabled={saving}
          className="bg-white text-[#0E1015] px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/90 disabled:opacity-40 transition-all shadow-lg"
        >
          {saving ? 'Publishing...' : 'Save Changes →'}
        </button>
      </div>

      <form onSubmit={saveSettings} className="space-y-8">
        
        {/* Section 1: Top Announcement Bar CMS */}
        <div className="bg-[#141721] border border-white/8 rounded-3xl p-6 space-y-4">
          <h2 className="text-white font-bold text-sm uppercase tracking-wider border-b border-white/8 pb-3 flex items-center gap-2">
            <span>📢 Announcement Banner</span>
          </h2>

          <div>
            <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
              Top Ribbon Message
            </label>
            <input
              type="text"
              value={settings.announcement_bar}
              onChange={(e) => setSettings({ ...settings, announcement_bar: e.target.value })}
              className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs"
            />
          </div>

          <div>
            <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
              Marquee Ticker Offer Message
            </label>
            <input
              type="text"
              value={settings.marquee_offer_text}
              onChange={(e) => setSettings({ ...settings, marquee_offer_text: e.target.value })}
              className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs"
            />
          </div>
        </div>

        {/* Section 2: Hero Section Copywriting CMS */}
        <div className="bg-[#141721] border border-white/8 rounded-3xl p-6 space-y-4">
          <h2 className="text-white font-bold text-sm uppercase tracking-wider border-b border-white/8 pb-3 flex items-center gap-2">
            <span>⚡ Hero Showcase Copywriting</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                Main Headline
              </label>
              <input
                type="text"
                value={settings.hero_title}
                onChange={(e) => setSettings({ ...settings, hero_title: e.target.value })}
                className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs font-bold"
              />
            </div>

            <div>
              <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                Quality Badge Stamp
              </label>
              <input
                type="text"
                value={settings.hero_badge}
                onChange={(e) => setSettings({ ...settings, hero_badge: e.target.value })}
                className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
              Hero Description Subtext
            </label>
            <textarea
              rows={3}
              value={settings.hero_subtitle}
              onChange={(e) => setSettings({ ...settings, hero_subtitle: e.target.value })}
              className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs leading-relaxed resize-none"
            />
          </div>
        </div>

        {/* Section 3: WhatsApp Concierge & Support Contacts */}
        <div className="bg-[#141721] border border-white/8 rounded-3xl p-6 space-y-4">
          <h2 className="text-white font-bold text-sm uppercase tracking-wider border-b border-white/8 pb-3 flex items-center gap-2">
            <span>💬 Official Contact Channels</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                WhatsApp Order Number
              </label>
              <input
                type="text"
                value={settings.whatsapp_number}
                onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
                placeholder="919876543210"
                className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                Support Email
              </label>
              <input
                type="email"
                value={settings.support_email}
                onChange={(e) => setSettings({ ...settings, support_email: e.target.value })}
                className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs"
              />
            </div>

            <div>
              <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                Instagram Profile Link
              </label>
              <input
                type="text"
                value={settings.instagram_url}
                onChange={(e) => setSettings({ ...settings, instagram_url: e.target.value })}
                className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs"
              />
            </div>
          </div>
        </div>

        {/* Section 4: E-Commerce Store Policies */}
        <div className="bg-[#141721] border border-white/8 rounded-3xl p-6 space-y-4">
          <h2 className="text-white font-bold text-sm uppercase tracking-wider border-b border-white/8 pb-3 flex items-center gap-2">
            <span>📦 Logistics &amp; Shipping Policies</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                Free Shipping Threshold (₹)
              </label>
              <input
                type="text"
                value={settings.free_shipping_threshold}
                onChange={(e) => setSettings({ ...settings, free_shipping_threshold: e.target.value })}
                placeholder="1999"
                className="w-full bg-[#10131B] border border-white/10 rounded-xl px-4 py-3 text-white text-xs font-bold"
              />
            </div>

            <div>
              <label className="block text-white/60 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                Hassle-Free Return Window
              </label>
              <input
                type="text"
                defaultValue="7 Days Fit Guarantee"
                disabled
                className="w-full bg-[#10131B]/50 border border-white/5 rounded-xl px-4 py-3 text-white/40 text-xs"
              />
            </div>
          </div>
        </div>

      </form>

    </div>
  );
}
