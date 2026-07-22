import { motion } from 'framer-motion';
import { ArrowRight, Zap, Clock } from 'lucide-react';
import { useQuote } from '../../context/QuoteContext';

export default function CtaBanner() {
  const { openQuote } = useQuote();

  return (
    <section className="w-full bg-[#FAF8F5] py-6 md:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-2xl border border-gold/30 bg-white p-5 sm:p-7 lg:py-5 lg:px-10 shadow-lg shadow-navy/5"
        >
          {/* Top glowing accent line */}
          <div aria-hidden className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-navy via-gold to-navy" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
            {/* Left Text & Realtime Status Block */}
            <div className="space-y-2 max-w-2xl">
              {/* Status Header Bar */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                {/* Live Availability Badge */}
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span>LIVE • Troupe Accepting Event Bookings</span>
                </div>

                {/* Reply Time Badge */}
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-0.5 text-xs font-semibold text-amber-800 border border-amber-200">
                  <Clock className="h-3 w-3 text-amber-600" />
                  <span>Avg reply &lt; 15 mins</span>
                </div>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h2 className="font-playfair text-xl font-bold leading-snug text-navy sm:text-2xl lg:text-3xl">
                  Ready to Create Something <span className="text-gold italic font-serif">Extraordinary?</span>
                </h2>
                <p className="mt-1 font-poppins text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Let's bring your dance vision to life with professional stage, folk & cinematic shows across Vizag, AP & Telangana.
                </p>
              </div>
            </div>

            {/* Right Action Button */}
            <div className="shrink-0 w-full md:w-auto flex justify-center md:justify-end">
              <button
                onClick={openQuote}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gold hover:bg-gold-light text-navy font-poppins text-xs md:text-sm font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 group whitespace-nowrap"
              >
                <Zap className="h-4 w-4 fill-navy text-navy" />
                <span>Get Instant Quote</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}







