import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ArrowRight, Sparkles } from 'lucide-react';
import { GALLERY, GALLERY_CATEGORIES } from '../../data/content';
import { useNavigate } from 'react-router-dom';
import SectionHeading from '../../components/SectionHeading';

export default function Gallery() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const navigate = useNavigate();

  const filtered = active === 'All' ? GALLERY : GALLERY.filter((g) => g.category === active);
  const items = filtered.slice(0, 6); // Curated Home Page subset

  return (
    <section id="gallery" className="relative section-pad bg-warm/30">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="SHOWCASE GALLERY"
          title={<>Dance Troupe <span className="text-gold italic font-serif">In Action</span></>}
          subtitle="Explore stage moments, village festival dances, wedding sangeet recaps, and live crowd excitement."
        />

        {/* Category Filter Pills (High-Contrast Styling) */}
        <div className="mx-auto mb-10 flex flex-wrap justify-center gap-2.5">
          {GALLERY_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-5 py-2.5 font-poppins text-xs font-semibold transition-all shadow-sm ${
                active === c
                  ? 'bg-navy text-gold font-bold border-2 border-gold shadow-md scale-105'
                  : 'bg-white text-navy border border-gold/30 hover:bg-gold/15 hover:border-gold font-semibold'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Photo Gallery Grid — Centered wrapping Flexbox for perfect alignment */}
        <div className="mx-auto flex flex-wrap justify-center gap-6 max-w-7xl">
          {items.map((g, i) => (
            <motion.button
              key={g.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setLightbox(g.id)}
              className="group relative aspect-[4/3] w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] overflow-hidden rounded-2xl border-2 border-gold/30 bg-navy shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 block text-left cursor-pointer"
            >
              <img src={g.src} alt={g.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/35 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />
              
              <div className="absolute inset-0 flex items-end p-5 text-left z-10">
                <div>
                  <span className="inline-flex items-center gap-1 font-poppins text-[10px] uppercase font-bold tracking-widest text-gold bg-navy/90 px-3 py-1 rounded-full border border-gold/40 mb-2 shadow-md">
                    <Sparkles className="h-3 w-3 text-gold" />
                    {g.category}
                  </span>
                  <p className="font-playfair text-base sm:text-lg font-bold text-white leading-tight">{g.title}</p>
                </div>
              </div>

              <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-gold text-navy opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100 group-hover:scale-110">
                <ZoomIn className="h-4.5 w-4.5" />
              </span>
            </motion.button>
          ))}
        </div>

        {/* Action Button to View Full Gallery Page */}
        <div className="mt-12 text-center">
          <button
            onClick={() => navigate('/gallery')}
            className="btn-gold px-8 py-3.5 text-xs sm:text-sm font-bold shadow-xl inline-flex items-center gap-2.5 hover:scale-105 transition-all"
          >
            <span>View Full Dance Gallery (All Photos & Videos)</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[80] grid place-items-center bg-navy/95 p-4 backdrop-blur-md"
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={GALLERY.find((g) => g.id === lightbox)?.src}
              alt=""
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-5xl rounded-3xl border-4 border-gold/40 object-contain shadow-2xl"
            />
            <button onClick={() => setLightbox(null)} className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-gold text-navy shadow-xl hover:scale-110 transition-transform">
              <X className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

