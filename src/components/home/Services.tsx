import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SERVICES } from '../../data/content';
import SectionHeading from '../../components/SectionHeading';

export default function Services() {
  const navigate = useNavigate();

  return (
    <section id="services" className="relative section-pad bg-warm/30">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="MT EVENTS SHOW COLLECTION"
          title={<>Our Dance <span className="text-gold italic font-serif">Show Collection</span></>}
          subtitle="Explore our real stage performances — Jatara folk dances, royal wedding sangeets, auditorium shows & birthday celebrations."
        />

        {/* Centered wrapping Flexbox for perfect column alignment */}
        <div className="mx-auto flex flex-wrap justify-center gap-7 max-w-7xl">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: (i % 3) * 0.08 }}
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

                <div className="p-6 text-left space-y-2">
                  <h3 className="font-playfair text-xl font-bold text-navy leading-snug">{s.title}</h3>
                  <p className="font-poppins text-xs sm:text-sm leading-relaxed text-slate-600 font-medium">{s.desc}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 text-left border-t border-gold/15">
                <button
                  onClick={() => navigate('/services')}
                  className="inline-flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-wider text-navy transition-all group-hover:text-gold"
                >
                  <span>Explore Performance Details</span>
                  <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <button onClick={() => navigate('/services')} className="btn-gold px-8 py-3.5 text-xs sm:text-sm font-bold shadow-xl inline-flex items-center gap-2.5 hover:scale-105 transition-all">
            <span>View Full Dance Show Catalog</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

