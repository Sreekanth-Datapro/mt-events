import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Play, Sparkles } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import TrustedBrands from '../components/home/TrustedBrands';
import PlanYourEvent from '../components/home/PlanYourEvent';
import { GALLERY, GALLERY_CATEGORIES } from '../data/content';
import SEO from '../components/SEO';

const VIDEO_GALLERY = [
  { id: 'v1', title: 'Stage Show Highlights', category: 'Stage Show', thumb: '/hero-main.jpg' },
  { id: 'v2', title: 'Durga Team Folk Dance Performance', category: 'Folk Dance', thumb: '/our-story.jpg' },
  { id: 'v3', title: 'Behind the Scenes Troupe Recap', category: 'Behind The Scenes', thumb: '/about-hero.jpg' },
];

export default function GalleryPage() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = active === 'All' ? GALLERY : GALLERY.filter((g) => g.category === active);

  const gallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "name": "MT EVENTS Performance Gallery",
    "description": "Photos and videos of folk, classical, wedding sangeet, and live auditorium dance shows."
  };

  return (
    <>
      <SEO
        title="Performance Gallery — MT EVENTS | Photos & Live Dance Video Recaps"
        description="Explore our photo & video gallery of live stage performances, traditional folk acts, corporate fests, sangeet choreographies, and temple festival shows."
        canonicalUrl="https://www.mtevents.in/gallery"
        schemaData={gallerySchema}
      />
      <PageHero
        variant="signature"
        badge="Performance Gallery"
        title="Moments Of Pure"
        italicTitle="Stage Brilliance."
        subtitle="A visual journey through village festival dance shows, folk performances, wedding sangeets, and live stage spectacles across AP & Telangana."
        image="/marriage-events.jpg"
        secondaryImage="/our-story.jpg"
        actionPrimaryText="Explore Photo & Video"
        actionSecondaryText="Book Dance Troupe"
      />

      {/* Trusted Brands Bar */}
      <TrustedBrands />

      <section className="section-pad bg-warm/30">
        <div className="mx-auto max-w-7xl">
          {/* Category Filter Pills (High-Contrast Light Mode Styling) */}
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

          {/* Photo Gallery Grid with Uniform 4:3 Aspect Ratio & Centered Alignment */}
          <div className="mx-auto flex flex-wrap justify-center gap-6 max-w-7xl">
            {items.map((g, i) => (
              <motion.button
                key={g.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: (i % 6) * 0.03 }}
                onClick={() => setLightbox(g.id)}
                className="group relative aspect-[4/3] w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] overflow-hidden rounded-2xl border-2 border-gold/30 bg-navy shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 block text-left cursor-pointer"
              >
                <img
                  src={g.src}
                  alt={g.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Dark Gradient Overlay for Maximum Text Readability */}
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
        </div>
      </section>

      {/* Plan Your Event Split Feature Section */}
      <PlanYourEvent />

      {/* VIDEO SHOWREEL SECTION */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="VIDEO HIGHLIGHTS"
            title={<>MT Troupe <span className="text-gold italic font-serif">Dance Showreel</span></>}
            subtitle="Watch live video recaps of our stage productions, village festival dance shows, and wedding sangeet performances."
          />

          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
            {VIDEO_GALLERY.map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="group relative aspect-video overflow-hidden rounded-3xl border-2 border-gold/30 bg-navy shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
              >
                <img
                  src={v.thumb}
                  alt={v.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
                
                <div className="absolute inset-0 grid place-items-center z-10">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-gold text-navy shadow-2xl transition-transform duration-300 group-hover:scale-115">
                    <Play className="h-7 w-7 fill-navy ml-0.5" />
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-left z-10">
                  <span className="font-poppins text-[10px] font-bold uppercase tracking-wider text-gold-light">{v.category}</span>
                  <p className="font-playfair font-bold text-sm sm:text-base text-white">{v.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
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
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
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
    </>
  );
}

