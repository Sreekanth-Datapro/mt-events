import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PREMIUM_SHOW, SERVICES } from '../../data/content';
import { useQuote } from '../../context/QuoteContext';

export default function PremiumPerformances() {
  const { openQuote } = useQuote();
  const navigate = useNavigate();

  return (
    <section id="premium" className="relative section-pad overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left — large image with sweeping arch frame & gold accents */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          {/* Outer Gold Arch Accent Frame */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-3 -top-3 bottom-3 right-3 rounded-tr-[160px] sm:rounded-tr-[220px] rounded-bl-3xl rounded-tl-3xl rounded-br-3xl border-4 border-gold/40 shadow-[0_0_30px_rgba(234,179,8,0.2)] z-0 hidden sm:block"
          />

          <div className="relative overflow-hidden rounded-tr-[140px] sm:rounded-tr-[200px] rounded-bl-3xl rounded-tl-3xl rounded-br-3xl border-4 border-gold/40 shadow-2xl z-10 group bg-navy">
            <img
              src={PREMIUM_SHOW.image}
              alt="MT EVENTS - Live On Stage Premium Dance Performance"
              className="aspect-[4/3] sm:aspect-[4/3] lg:aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
          </div>

          <div className="absolute bottom-6 left-6 rounded-2xl bg-navy/95 border-2 border-gold/40 px-6 py-3.5 backdrop-blur-md shadow-2xl z-20 text-left">
            <p className="font-poppins text-xs font-bold uppercase tracking-[0.25em] text-gold">MT EVENTS</p>
            <p className="font-playfair text-xl font-bold text-white">Live On Stage</p>
          </div>
        </motion.div>

        {/* Right — content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <span className="section-eyebrow">MT EVENTS</span>
          <h2 className="font-playfair text-3xl font-bold leading-tight text-navy md:text-5xl">
            Premium <span className="gradient-text">Performances</span>
          </h2>
          <p className="mt-5 font-poppins text-base leading-relaxed text-charcoal md:text-lg">
            From intimate folk dance acts to grand stage productions — MT EVENTS brings
            professional choreography, stunning costumes, and unforgettable energy to every show.
          </p>

          <ul className="mt-8 space-y-4">
            {PREMIUM_SHOW.highlights.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3"
              >
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="font-poppins text-sm text-navy md:text-base">{item}</span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-4">
            <button onClick={openQuote} className="btn-gold">
              Book A Dance Show
            </button>
            <button onClick={() => navigate('/services')} className="btn-ghost">
              View All Shows <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Mini preview cards */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {SERVICES.slice(0, 3).map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="group overflow-hidden rounded-lg border border-gold/15"
              >
                <img src={s.image} alt={s.title} className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <p className="truncate px-2 py-2 font-poppins text-[10px] font-semibold uppercase tracking-wide text-navy">{s.title}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
