import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import PageHero from '../components/PageHero';
import HowWeWork from '../components/services/HowWeWork';
import SignaturePackages from '../components/services/SignaturePackages';
import { SERVICES } from '../data/content';
import { useQuote } from '../context/QuoteContext';
import SEO from '../components/SEO';

const BENEFITS = ['Free Consultation', 'Custom Choreography', 'Costume & Prop Support', '50+ Trained Dancers'];

export default function ServicesPage() {
  const { openQuote } = useQuote();

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "MT EVENTS Dance Performances",
    "provider": {
      "@type": "LocalBusiness",
      "name": "MT EVENTS"
    },
    "areaServed": ["Andhra Pradesh", "Telangana"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Dance Shows Catalog",
      "itemListElement": SERVICES.map((s) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": s.title,
          "description": s.desc
        }
      }))
    }
  };

  return (
    <>
      <SEO
        title="Dance Shows & Services — MT EVENTS | Sangeet, Folk & Stage Productions"
        description="Browse professional dance performances by MT EVENTS: Jatara folk dance, traditional Dappu & Lambadi, royal wedding sangeet, and mega auditorium stage shows."
        canonicalUrl="https://www.mtevents.in/services"
        schemaData={servicesSchema}
      />
      <PageHero
        variant="services"
        badge="Dance Shows & Services"
        title="Every Stage Show,"
        italicTitle="Perfectly Choreographed."
        subtitle="Explore MT EVENTS full range of professional dance performances across Andhra Pradesh & Telangana."
        image="/auditorium-show.jpg"
        actionPrimaryText="Book A Show Now"
        actionSecondaryText="View Performance Gallery"
      />

      {/* 1. Dance Show Collection Grid */}
      <section className="section-pad bg-warm/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-poppins text-xs font-bold uppercase tracking-widest text-gold">STAGE PERFORMANCE CATALOG</span>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-navy mt-1">Our Dance Show Categories</h2>
            <p className="font-poppins text-xs sm:text-sm text-slate-600 mt-2 font-medium">From village festivals and traditional folk to grand wedding sangeets and auditorium stage shows.</p>
          </div>

          {/* Centered wrapping Flexbox for perfect column alignment */}
          <div className="mx-auto flex flex-wrap justify-center gap-7 max-w-7xl">
            {SERVICES.map((s, i) => (
              <motion.article
                key={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="group overflow-hidden rounded-3xl border-2 border-gold/30 bg-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 flex flex-col justify-between w-full sm:w-[calc(50%-14px)] lg:w-[calc(33.333%-19px)]"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                    <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-navy text-gold border border-gold/40 shadow-xl">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="absolute right-4 bottom-3 inline-flex items-center gap-1 font-poppins text-[10px] uppercase font-bold tracking-widest text-gold bg-navy/90 px-3 py-1 rounded-full border border-gold/40 shadow-md">
                      <Sparkles className="h-3 w-3 text-gold" />
                      MT Show
                    </span>
                  </div>
                  <div className="p-6 text-left">
                    <h3 className="font-playfair text-xl font-bold text-navy leading-snug">{s.title}</h3>
                    <p className="font-poppins text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed font-medium">{s.desc}</p>
                    <ul className="mt-4 space-y-1.5 pt-3 border-t border-slate-100">
                      {BENEFITS.map((b) => (
                        <li key={b} className="flex items-center gap-2 font-poppins text-xs font-semibold text-slate-700">
                          <Check className="h-3.5 w-3.5 text-gold shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 pt-0 text-left">
                  <button onClick={openQuote} className="btn-gold w-full py-3 text-xs font-bold shadow-md inline-flex items-center justify-center gap-2">
                    <span>Book This Show</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. HOW WE WORK (Seamless Experience Process Line) */}
      <HowWeWork />

      {/* 3. OUR SIGNATURE PACKAGES (Pricing Cards) */}
      <SignaturePackages />
    </>
  );
}
