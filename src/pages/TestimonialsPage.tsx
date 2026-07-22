import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import { TESTIMONIALS } from '../data/content';
import SEO from '../components/SEO';

export default function TestimonialsPage() {
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length);
  const prev = () => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <SEO
        title="Client Testimonials — MT EVENTS | Reviews & Success Stories"
        description="Read real reviews from our clients: college fest organizers, wedding couples, corporate hosts, and temple festival organizers recommending MT EVENTS dance troupe."
        canonicalUrl="https://www.mtevents.in/testimonials"
      />
      <PageHero
        badge="Testimonials"
        title="Applause From Our"
        italicTitle="Valued Event Clients."
        subtitle="Real words and ratings from event hosts whose dance shows we had the honor to choreograph."
        image="https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="section-pad">
        <div className="mx-auto max-w-4xl text-left">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="bg-white border border-gold/20 shadow-xl rounded-3xl p-8 md:p-12 relative"
              >
                <Quote className="absolute -top-5 left-8 h-12 w-12 text-gold/30" />
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: TESTIMONIALS[idx].rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-gold" />
                  ))}
                </div>
                <p className="mt-5 font-poppins text-lg italic text-slate-800 md:text-2xl leading-relaxed">
                  "{TESTIMONIALS[idx].text}"
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <img src={TESTIMONIALS[idx].avatar} alt={TESTIMONIALS[idx].name} className="h-14 w-14 rounded-full border-2 border-gold object-cover shadow-sm" />
                  <div>
                    <p className="font-playfair text-lg font-bold text-navy">{TESTIMONIALS[idx].name}</p>
                    <p className="font-poppins text-sm text-gold-light font-medium">{TESTIMONIALS[idx].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <button onClick={prev} className="absolute -left-5 top-1/2 hidden -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full bg-white border border-gold/30 text-navy shadow-md hover:bg-gold hover:text-navy transition-colors md:grid">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={next} className="absolute -right-5 top-1/2 hidden -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full bg-white border border-gold/30 text-navy shadow-md hover:bg-gold hover:text-navy transition-colors md:grid">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 flex justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-2 rounded-full transition-all ${i === idx ? 'w-8 bg-gold' : 'w-2 bg-navy/20'}`}
              />
            ))}
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3 text-left">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white border border-gold/20 shadow-md rounded-2xl p-6"
            >
              <div className="flex gap-1 text-gold">
                {Array.from({ length: t.rating }).map((_, j) => <Star key={j} className="h-4 w-4 fill-gold" />)}
              </div>
              <p className="mt-3 font-poppins text-sm text-slate-700 leading-relaxed">"{t.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="h-11 w-11 rounded-full object-cover shadow-sm" />
                <div>
                  <p className="font-playfair text-sm font-bold text-navy">{t.name}</p>
                  <p className="font-poppins text-xs text-gold-light font-medium">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

