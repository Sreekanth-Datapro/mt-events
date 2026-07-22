import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Camera, Phone, ShieldCheck, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useQuote } from '../context/QuoteContext';

export type HeroVariant = 'about' | 'services' | 'gallery' | 'contact' | 'signature' | 'default';

export default function PageHero({
  badge,
  title,
  italicTitle,
  subtitle,
  image,
  secondaryImage,
  variant = 'default',
  actionPrimaryText = 'Get Instant Quote',
  actionSecondaryText = 'Explore Shows',
  onPrimaryClick,
  onSecondaryClick,
}: {
  badge: string;
  title: React.ReactNode;
  italicTitle?: string;
  subtitle: string;
  image: string;
  secondaryImage?: string;
  variant?: HeroVariant;
  actionPrimaryText?: string;
  actionSecondaryText?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}) {
  const { openQuote } = useQuote();
  const navigate = useNavigate();

  const handlePrimary = onPrimaryClick || openQuote;
  const handleSecondary = onSecondaryClick || (() => navigate('/services'));

  return (
    <section className="relative overflow-hidden bg-warm pt-24 sm:pt-28 lg:pt-32 pb-14">
      {/* Background Gold Ambient Rings */}
      <div aria-hidden className="pointer-events-none absolute -right-[18%] top-[8%] h-[92%] w-[68%] rounded-full border border-gold/25 opacity-70" />
      <div aria-hidden className="pointer-events-none absolute -right-[12%] top-[14%] h-[78%] w-[58%] rounded-full border border-gold/10" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-12 lg:px-10">
        {/* Left Column — Text & Copy */}
        <div className="text-left space-y-4 pt-2 sm:pt-4">
          {/* Live Availability Radar Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>LIVE • Troupe Accepting Performance Bookings</span>
          </motion.div>

          {/* Eyebrow Tag & Main Title */}
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-gold mb-1">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>{badge}</span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="font-playfair text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[3.2rem] tracking-tight"
            >
              {title}
            </motion.h1>
          </div>

          {italicTitle && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-serif text-2xl font-medium italic text-gold md:text-3xl"
            >
              {italicTitle}
            </motion.p>
          )}

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="max-w-lg font-poppins text-sm sm:text-base leading-relaxed text-charcoal"
          >
            {subtitle}
          </motion.p>

          {/* Action Controls */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="pt-3 flex flex-wrap items-center gap-3.5"
          >
            <button onClick={handlePrimary} className="btn-primary">
              <span>{actionPrimaryText}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button onClick={handleSecondary} className="btn-ghost">
              {actionSecondaryText}
            </button>
          </motion.div>
        </div>

        {/* Right Column — Distinct Frame Variations Per Page */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.75 }}
          className="relative mx-auto w-full max-w-[540px] lg:max-w-none pt-2 sm:pt-4"
        >
          {/* Ambient Gold Glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-6 -top-6 h-72 w-72 rounded-full bg-gradient-to-bl from-gold/30 via-amber-500/15 to-transparent blur-3xl animate-pulse z-0"
          />

          {/* VARIANT SIGNATURE: SWEEPING ARCH + OUTER GOLD RING + VERTICAL SOCIAL SIDEBAR */}
          {variant === 'signature' && (
            <>
              <div
                aria-hidden
                className="pointer-events-none absolute -left-4 -top-3 bottom-3 right-4 rounded-tl-[200px] sm:rounded-tl-[260px] lg:rounded-tl-[300px] rounded-br-[60px] border-4 border-gold/50 shadow-[0_0_35px_rgba(234,179,8,0.25)] z-0 hidden sm:block"
              />
              <div className="relative overflow-hidden rounded-tl-[180px] sm:rounded-tl-[240px] lg:rounded-tl-[270px] rounded-tr-[28px] rounded-bl-[28px] rounded-br-[60px] border-4 border-gold/40 shadow-2xl h-[380px] sm:h-[440px] lg:h-[480px] w-full mx-auto group bg-navy z-10">
                <img src={image} alt={badge} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                <div className="absolute bottom-5 left-6 text-left z-20">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-navy/90 border border-gold/40 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold shadow-xl backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5 text-gold" />
                    <span>MT EVENTS • Professional Dance Troupe</span>
                  </span>
                </div>
              </div>
            </>
          )}

          {/* VARIANT 1: ABOUT PAGE (DIAGONAL DOUBLE ARCH SWEEP) */}
          {variant === 'about' && (
            <>
              <div
                aria-hidden
                className="pointer-events-none absolute -right-4 -top-3 bottom-3 left-4 rounded-tr-[200px] sm:rounded-tr-[260px] rounded-bl-[200px] sm:rounded-bl-[260px] rounded-tl-[28px] rounded-br-[28px] border-4 border-gold/50 shadow-[0_0_35px_rgba(234,179,8,0.2)] z-0 hidden sm:block"
              />
              <div className="relative overflow-hidden rounded-tr-[180px] sm:rounded-tr-[240px] rounded-bl-[180px] sm:rounded-bl-[240px] rounded-tl-[28px] rounded-br-[28px] border-4 border-gold/40 shadow-2xl h-[380px] sm:h-[440px] lg:h-[480px] w-full mx-auto group bg-navy z-10">
                <img src={image} alt={badge} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                <div className="absolute bottom-5 right-5 text-right z-20">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-navy/90 border border-gold/40 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold shadow-xl backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5 text-gold" />
                    <span>Behind The Scenes • MT Story</span>
                  </span>
                </div>
              </div>
            </>
          )}

          {/* VARIANT 2: SERVICES PAGE (HEXAGONAL SHIELD CAPSULE FRAME) */}
          {variant === 'services' && (
            <>
              <div
                aria-hidden
                className="pointer-events-none absolute -left-4 -top-4 bottom-4 right-4 rounded-tl-[130px] sm:rounded-tl-[170px] rounded-br-[130px] sm:rounded-br-[170px] rounded-tr-3xl rounded-bl-3xl border-4 border-gold/40 z-0 hidden sm:block"
              />
              <div className="relative overflow-hidden rounded-tl-[110px] sm:rounded-tl-[150px] rounded-br-[110px] sm:rounded-br-[150px] rounded-tr-3xl rounded-bl-3xl border-4 border-gold/50 shadow-2xl h-[380px] sm:h-[440px] lg:h-[480px] w-full mx-auto group bg-navy z-10">
                <img src={image} alt={badge} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
                <div className="absolute top-5 left-5 z-20">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy shadow-xl">
                    <ShieldCheck className="h-3.5 w-3.5 text-navy" />
                    <span>6 Stage Show Categories</span>
                  </span>
                </div>
                <div className="absolute bottom-5 right-5 z-20">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-navy/90 border border-gold/40 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold shadow-xl backdrop-blur-md">
                    <Star className="h-3.5 w-3.5 text-gold" />
                    <span>Folk • Sangeet • Fusion</span>
                  </span>
                </div>
              </div>
            </>
          )}

          {/* VARIANT 3: GALLERY PAGE (LEFT-SIDE FULL BORDER RADIUS SWEEP) */}
          {variant === 'gallery' && (
            <>
              {/* Outer Gold Left-Curved Accent Ring */}
              <div
                aria-hidden
                className="pointer-events-none absolute -left-4 -top-3 bottom-3 right-4 rounded-l-[200px] sm:rounded-l-[260px] rounded-r-3xl border-4 border-gold/50 shadow-[0_0_35px_rgba(234,179,8,0.25)] z-0 hidden sm:block"
              />
              <div className="relative z-10 w-full mx-auto">
                <div className="relative overflow-hidden rounded-l-[180px] sm:rounded-l-[240px] rounded-r-3xl border-4 border-gold/40 shadow-2xl h-[380px] sm:h-[440px] lg:h-[470px] w-full group bg-navy">
                  <img src={image} alt={badge} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                  <div className="absolute top-5 right-6 text-right z-20">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-navy/90 border border-gold/40 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold shadow-xl backdrop-blur-md">
                      <Camera className="h-3.5 w-3.5 text-gold" />
                      <span>500+ Live Show Highlights</span>
                    </span>
                  </div>
                </div>
                {/* Secondary Floating Overlapping Stage Photo */}
                <div className="absolute -bottom-6 -right-4 hidden sm:block w-40 h-28 rounded-2xl overflow-hidden border-4 border-gold shadow-2xl z-20 bg-navy group">
                  <img
                    src={secondaryImage || 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600'}
                    alt="Live Show Preview"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
            </>
          )}

          {/* VARIANT 4: CONTACT PAGE (ROYAL TEMPLE/DOME ARCH PORTAL) */}
          {variant === 'contact' && (
            <>
              <div
                aria-hidden
                className="pointer-events-none absolute -left-3 -top-3 bottom-3 right-3 rounded-t-[220px] sm:rounded-t-[280px] rounded-b-[2.5rem] border-4 border-gold/50 shadow-[0_0_35px_rgba(234,179,8,0.25)] z-0 hidden sm:block"
              />
              <div className="relative overflow-hidden rounded-t-[200px] sm:rounded-t-[250px] rounded-b-[2.5rem] border-4 border-gold/40 shadow-2xl h-[380px] sm:h-[440px] lg:h-[480px] w-full mx-auto group bg-navy z-10">
                <img src={image} alt={badge} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-center z-20">
                  <span className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2 text-xs font-bold uppercase tracking-wider text-navy shadow-2xl">
                    <Phone className="h-4 w-4 fill-navy text-navy" />
                    <span>Instant Troupe Booking • Vizag</span>
                  </span>
                </div>
              </div>
            </>
          )}

          {/* DEFAULT VARIANT */}
          {variant === 'default' && (
            <div className="relative overflow-hidden rounded-3xl border-4 border-gold/30 shadow-2xl h-[360px] sm:h-[400px] lg:h-[440px] w-full mx-auto group bg-navy z-10">
              <img src={image} alt={badge} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}






