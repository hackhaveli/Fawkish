'use client';

import React, { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#0B111E] text-white pt-16 pb-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Main 3-Column Footer Grid (Exact Match with Reference Image 1) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          
          {/* Brand Col (4 cols) */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="font-sans font-black text-2xl tracking-[0.2em] uppercase text-white">
                FAWKISH
              </span>
            </div>
            <p className="text-white/60 text-xs font-sans max-w-sm leading-relaxed mb-6">
              Contemporary Heavyweight Menswear. Engineered with 380 GSM combed organic cotton. Timeless streetwear silhouettes built to last.
            </p>
            <p className="text-[11px] text-accent font-sans font-semibold uppercase tracking-wider">
              Official Store • fawkish.com
            </p>
          </div>

          {/* Quick Links (4 cols) */}
          <div className="md:col-span-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs font-sans text-white/60">
              <li><a href="#products" className="hover:text-white transition-colors">Privacy policy</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Shipping policy</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Terms of service &amp; Returns</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Subscribe to our emails (4 cols) */}
          <div className="md:col-span-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-white mb-2">
              Subscribe to our emails
            </h4>
            <p className="text-xs text-white/60 font-sans mb-4">
              Join our VIP list for secret drops and early archive access.
            </p>

            {subscribed ? (
              <div className="bg-white/10 text-white p-3 rounded-lg text-xs font-sans">
                ✓ Thank you for subscribing! Check your inbox soon.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  required
                  className="w-full bg-[#162032] border border-white/15 rounded-md px-4 py-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                />
                <button
                  type="submit"
                  className="w-full bg-white text-[#0B111E] font-sans font-bold text-xs uppercase tracking-widest py-3 rounded-md hover:bg-white/90 transition-colors"
                >
                  Sign up
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Social Icons & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          
          <div className="flex items-center gap-5 text-white/60">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="X">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>

          <p className="text-white/40 text-xs font-sans">
            © {new Date().getFullYear()} FAWKISH (fawkish.com). All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}