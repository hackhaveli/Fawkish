'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/admin/dashboard', icon: '⚡', label: 'Dashboard', badge: null },
  { href: '/admin/products', icon: '👕', label: 'Products', badge: 'Catalog' },
  { href: '/admin/categories', icon: '🗂️', label: 'Categories', badge: null },
  { href: '/admin/orders', icon: '📦', label: 'Orders & CRM', badge: 'Live' },
  { href: '/admin/coupons', icon: '🏷️', label: 'Discounts & Offers', badge: 'Promo' },
  { href: '/admin/testimonials', icon: '⭐', label: 'Reviews & Fits', badge: null },
  { href: '/admin/settings', icon: '⚙️', label: 'Store CMS & Config', badge: null },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (pathname !== '/admin') {
      const auth = sessionStorage.getItem('fawkish_admin_auth');
      if (auth !== 'true') router.replace('/admin');
    }
  }, [pathname, router]);

  if (!mounted) return null;
  if (pathname === '/admin') return <>{children}</>;

  const handleLogout = () => {
    sessionStorage.removeItem('fawkish_admin_auth');
    router.replace('/admin');
  };

  return (
    <div className="admin-cursor-restore min-h-screen bg-[#0E1015] text-[#E2E8F0] flex" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#141721] border-r border-white/8 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-6 border-b border-white/8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white text-[#0E1015] font-black rounded-xl flex items-center justify-center font-serif text-base shadow-md">
              F
            </div>
            <div>
              <div className="text-white font-black text-sm tracking-[0.18em] uppercase">FAWKISH</div>
              <div className="text-white/40 text-[10px] font-medium tracking-wider uppercase">HQ Management</div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                  active
                    ? 'bg-white text-[#0E1015] shadow-md font-bold'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[9px] px-2 py-0.5 rounded-full uppercase font-bold tracking-wider ${
                      active ? 'bg-[#0E1015] text-white' : 'bg-white/10 text-white/70'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/8 space-y-1.5 bg-[#10131B]">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/5 text-xs font-medium transition-all"
          >
            <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            <span>Live Store (fawkish.com)</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-red-400/80 hover:text-red-400 hover:bg-red-500/10 text-xs font-medium transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-64 min-h-screen flex flex-col">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 bg-[#141721]/90 backdrop-blur-md border-b border-white/8 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-white/70 hover:text-white"
              aria-label="Toggle Sidebar"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="text-white/40 text-xs font-medium">
              {NAV_ITEMS.find((n) => pathname.startsWith(n.href))?.label || 'Admin Control'}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full text-green-400 text-[10px] font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span>Production Live</span>
            </div>
          </div>
        </header>

        {/* Dynamic Page Component */}
        <main className="flex-1 p-6 lg:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>

    </div>
  );
}
