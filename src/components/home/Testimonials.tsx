import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../../data/content';
import SectionHeading from '../../components/SectionHeading';

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length);
  const prev = () => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="testimonials" className="relative section-pad bg-white">
      <SectionHeading
        eyebrow="Testimonials"
        title={<>Applause From <span className="gradient-text">Our Clients</span></>}
        subtitle="Real stories from hosts who trusted MT EVENTS with their dance show moments."
      />

      <div className="mx-auto max-w-4xl">
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="card-regal relative p-8 md:p-12"
            >
              <Quote className="absolute -top-4 left-8 h-10 w-10 text-gold/30" />
              <div className="flex gap-1 text-gold">
                {Array.from({ length: TESTIMONIALS[idx].rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 font-playfair text-lg italic text-navy md:text-xl">"{TESTIMONIALS[idx].text}"</p>
              <div className="mt-6 flex items-center gap-4">
                <img src={TESTIMONIALS[idx].avatar} alt={TESTIMONIALS[idx].name} className="h-12 w-12 rounded-full border-2 border-gold object-cover" />
                <div>
                  <p className="font-playfair font-bold text-navy">{TESTIMONIALS[idx].name}</p>
                  <p className="font-poppins text-sm text-charcoal">{TESTIMONIALS[idx].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button onClick={prev} className="absolute -left-3 top-1/2 hidden -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full border border-gold/30 bg-white text-navy hover:bg-navy hover:text-gold md:grid">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button onClick={next} className="absolute -right-3 top-1/2 hidden -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full border border-gold/30 bg-white text-navy hover:bg-navy hover:text-gold md:grid">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-8 bg-gold' : 'w-2 bg-navy/20'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
