'use client';

import React, { useEffect, useRef, useState } from 'react';

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const dur = 1600;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - t, 4);
          setVal(Math.round(ease * to));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);

  return <span ref={ref}>{val}{suffix}</span>;
}

const STATS = [
  { to: 500, suffix: '+', label: 'Verified Fit Reviews', note: 'Across India' },
  { to: 380, suffix: ' GSM', label: 'Combed Organic Cotton', note: 'Heavyweight Spec' },
  { to: 4, suffix: '.9★', label: 'Customer Satisfaction', note: 'Highest Rated Fit' },
  { to: 1200, suffix: '+', label: 'Pieces Delivered', note: 'Express Domestic' },
];

export default function StatsSection() {
  return (
    <section className="bg-secondary/40 border-b border-border py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col items-center text-center ${
              i < 3 ? 'lg:border-r lg:border-border/80 lg:pr-8' : ''
            }`}
          >
            <p className="font-serif text-foreground text-3xl sm:text-4xl lg:text-5xl font-normal mb-2">
              <Counter to={s.to} suffix={s.suffix} />
            </p>
            <p className="text-foreground text-xs font-sans font-semibold tracking-wider uppercase mb-1">
              {s.label}
            </p>
            <p className="text-[11px] text-muted-foreground font-sans">
              {s.note}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
