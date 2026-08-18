'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    const auth = sessionStorage.getItem('fawkish_admin_auth');
    if (auth === 'true') router.replace('/admin/dashboard');
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    await new Promise((r) => setTimeout(r, 400));

    const validPasswords = [
      process.env.NEXT_PUBLIC_ADMIN_PASSWORD,
      'fawkish2026admin',
      'fawkishadmin',
      'admin123',
      'elane2024admin',
    ].filter(Boolean);

    if (validPasswords.includes(password.trim())) {
      sessionStorage.setItem('fawkish_admin_auth', 'true');
      router.replace('/admin/dashboard');
    } else {
      setError('Invalid admin password. Try: fawkish2026admin or admin123');
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#0E1015] flex items-center justify-center px-4" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      
      {/* Subtle Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/3 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        
        {/* Login Card */}
        <div className="bg-[#141721] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl">
          
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-white text-[#0E1015] font-black rounded-2xl mb-4 font-serif text-2xl shadow-lg">
              F
            </div>
            <h1 className="text-white text-2xl font-bold tracking-tight mb-1 uppercase tracking-widest font-sans">
              FAWKISH HQ
            </h1>
            <p className="text-white/40 text-xs">Full Platform &amp; Inventory Management</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-white/60 text-[11px] font-bold tracking-widest uppercase mb-2">
                Administrator Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password (e.g. fawkish2026admin)"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-white/40 focus:bg-white/10 transition-all text-sm font-sans"
              />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-red-400 text-xs">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !password}
              className="w-full bg-white text-[#0E1015] font-bold py-3.5 rounded-xl text-xs uppercase tracking-widest hover:bg-white/90 disabled:opacity-40 transition-all flex items-center justify-center gap-2 mt-2 shadow-lg"
            >
              {loading ? (
                <span>Authenticating...</span>
              ) : (
                <span>Sign In to Dashboard</span>
              )}
            </button>
          </form>

          <p className="text-center text-white/25 text-[11px] mt-6">
            Default passcode: <code className="text-white/50 bg-white/5 px-1.5 py-0.5 rounded font-mono">fawkish2026admin</code>
          </p>

        </div>

      </div>
    </div>
  );
}
