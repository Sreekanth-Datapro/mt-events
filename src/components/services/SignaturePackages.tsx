import { motion } from 'framer-motion';
import { Star, Shield, Crown, Check, ArrowRight } from 'lucide-react';
import { useQuote } from '../../context/QuoteContext';

const PACKAGES = [
  {
    name: 'Essentials',
    subtitle: 'Perfect for intimate gatherings & solo acts',
    icon: Star,
    popular: false,
    price: '₹50,000*',
    features: [
      'Planning & Coordination',
      'Choreography & Rehearsal Session',
      'Basic Costumes & Music Mix',
    ],
  },
  {
    name: 'Signature',
    subtitle: 'Ideal for weddings, village festivals & sangeet shows',
    icon: Shield,
    popular: true,
    price: '₹3,50,000*',
    features: [
      'End-to-End Troupe Performance (10-25 Dancers)',
      'Premium Costumes, Props & Styling',
      'Pyrotechnics, Cold Fire & Fog Synergy',
      'Full Stage Entertainment & Host Coordination',
    ],
  },
  {
    name: 'Elite',
    subtitle: 'For grand, luxurious mega fests & stage productions',
    icon: Crown,
    popular: false,
    price: 'Custom Quote',
    features: [
      'Bespoke Concept & Show Design',
      'Celebrity Choreographers & 50+ Troupe Dancers',
      'LED Backdrop Screen & Concert Stage Logistics',
      'Full VIP Hospitality & Event Management',
    ],
  },
];

export default function SignaturePackages() {
  const { openQuote } = useQuote();

  return (
    <section className="section-pad bg-warm/30 border-t border-gold/20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        {/* Eyebrow Line & Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-gold" />
            <span className="font-poppins text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">
              OUR SIGNATURE PACKAGES
            </span>
            <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-gold" />
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight">
            Curated Experiences <span className="text-gold italic font-serif">for Every Need</span>
          </h2>
        </div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                pkg.popular
                  ? 'bg-white border-4 border-gold shadow-2xl scale-105 z-10'
                  : 'bg-white border-2 border-slate-200/80 hover:border-gold/50 shadow-lg'
              }`}
            >
              {/* Most Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-6 py-1.5 font-poppins text-xs font-extrabold uppercase tracking-widest text-navy shadow-lg">
                  MOST POPULAR
                </div>
              )}

              <div>
                {/* Header Icon Box */}
                <div className="mb-6 inline-flex">
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl ${pkg.popular ? 'bg-navy text-gold' : 'bg-navy text-white'} shadow-md`}>
                    <pkg.icon className="h-7 w-7" />
                  </span>
                </div>

                {/* Package Name & Subtitle */}
                <h3 className="font-playfair text-2xl font-bold text-navy leading-tight">
                  {pkg.name}
                </h3>
                <p className="font-poppins text-xs text-slate-500 font-medium mt-1 mb-6 min-h-[36px]">
                  {pkg.subtitle}
                </p>

                {/* Bullet List */}
                <ul className="space-y-3.5 border-t border-slate-100 pt-6">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-left">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-gold/20 text-gold">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span className="font-poppins text-xs sm:text-sm font-semibold text-slate-700 leading-snug">
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price & Action Button */}
              <div className="mt-8 pt-6 border-t border-slate-100 text-left">
                <p className="font-poppins text-[10px] font-bold uppercase tracking-widest text-gold-dark">
                  STARTING FROM
                </p>
                <p className="font-playfair text-2xl sm:text-3xl font-extrabold text-navy mt-0.5">
                  {pkg.price}
                </p>

                <button
                  onClick={openQuote}
                  className={`mt-5 w-full py-3.5 rounded-sm font-poppins text-xs font-bold uppercase tracking-wider transition-all inline-flex items-center justify-center gap-2 ${
                    pkg.popular
                      ? 'btn-gold shadow-lg'
                      : 'border-2 border-navy bg-navy text-white hover:bg-gold hover:text-navy hover:border-gold'
                  }`}
                >
                  <span>Request Package Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
