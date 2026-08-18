'use client';

import React from 'react';

const REVIEWS = [
  {
    name: 'Prateek Goyal',
    stars: 5,
    quote: 'Amazing product, seamless delivery experience. High praise for the structured 380 GSM cotton drape.',
    city: 'Mumbai',
  },
  {
    name: 'Sameer Malik',
    stars: 5,
    quote: 'Ordered the heavyweight boxy tee. Quality is outstanding, holds its boxy shape after multiple washes.',
    city: 'Delhi NCR',
  },
  {
    name: 'Aarav Choudhary',
    stars: 5,
    quote: 'Comfort and fit are top-notch. Fast shipping and smooth WhatsApp support for sizing.',
    city: 'Bangalore',
  },
  {
    name: 'Rohan Verma',
    stars: 5,
    quote: 'Great customer service and premium heavy fabric. Will definitely buy from the next drop again.',
    city: 'Pune',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-20 px-6 lg:px-12 border-b border-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <h2 className="font-sans text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-foreground text-center mb-14">
          What Our Customers Say
        </h2>

        {/* 4 Review Cards Grid (Exact Match with Reference Image 1) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((rev) => (
            <div
              key={rev.name}
              className="bg-[#FAFAF8] border border-border/80 rounded-xl p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                {/* Author Avatar & Info */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-foreground text-primary-foreground flex items-center justify-center font-sans font-bold text-xs flex-shrink-0">
                    {rev.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-xs uppercase text-foreground leading-snug">
                      {rev.name}
                    </h3>
                    <p className="text-[10px] text-muted-foreground font-sans">{rev.city}</p>
                  </div>
                </div>

                {/* 5 Gold Stars */}
                <div className="flex items-center gap-0.5 text-[#F5A623] mb-4">
                  {Array.from({ length: rev.stars }).map((_, i) => (
                    <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xs font-sans text-muted-foreground leading-relaxed">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}