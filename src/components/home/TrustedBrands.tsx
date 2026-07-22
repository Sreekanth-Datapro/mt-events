import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const BRANDS = [
  { name: 'Novotel', subtitle: 'Luxury Hotel & Events' },
  { name: 'Vizag Steel', subtitle: 'RINL Corporate Event' },
  { name: 'NTPC', subtitle: 'National Thermal Power' },
  { name: 'BHEL', subtitle: 'Bharat Heavy Electricals' },
  { name: 'CMR Group', subtitle: 'Cultural Celebrations' },
  { name: 'Swagath Grand', subtitle: 'Grand Sangeet Venues' },
];

export default function TrustedBrands() {
  const [startIndex, setStartIndex] = useState(0);

  const prev = () => setStartIndex((i) => (i === 0 ? BRANDS.length - 4 : i - 1));
  const next = () => setStartIndex((i) => (i >= BRANDS.length - 4 ? 0 : i + 1));

  return (
    <section className="py-12 bg-cream/40 border-y border-gold/20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header Eyebrow line */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-gold" />
          <span className="font-poppins text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">
            TRUSTED BY LEADING BRANDS
          </span>
          <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-gold" />
        </div>

        {/* Brand Logo Carousel Row */}
        <div className="relative flex items-center justify-between gap-4">
          <button
            onClick={prev}
            aria-label="Previous Brand"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white border border-gold/30 text-navy shadow-md transition-all hover:bg-gold hover:text-navy hover:scale-110 focus:outline-none"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full items-center justify-items-center">
            {BRANDS.slice(startIndex, startIndex + 4).map((b) => (
              <motion.div
                key={b.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center justify-center p-3 text-center transition-transform hover:scale-105"
              >
                <span className="font-playfair text-xl sm:text-2xl font-extrabold text-navy/70 hover:text-navy tracking-tight">
                  {b.name}
                </span>
                <span className="font-poppins text-[10px] font-semibold uppercase tracking-wider text-slate-400 mt-0.5">
                  {b.subtitle}
                </span>
              </motion.div>
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next Brand"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white border border-gold/30 text-navy shadow-md transition-all hover:bg-gold hover:text-navy hover:scale-110 focus:outline-none"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
