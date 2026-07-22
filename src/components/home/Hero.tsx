import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star, Trophy, Users, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { HERO_IMAGES } from '../../data/content';

export default function Hero() {
  const main = HERO_IMAGES[0];
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-warm pt-24 sm:pt-28 lg:pt-32 pb-14">
      {/* Concert Spotlight Ambient Glow Effects */}
      <div aria-hidden className="pointer-events-none absolute -right-[15%] top-[5%] h-[85%] w-[65%] rounded-full bg-gradient-to-br from-gold/20 via-amber-400/10 to-transparent blur-3xl opacity-80" />
      <div aria-hidden className="pointer-events-none absolute -right-[18%] top-[8%] h-[92%] w-[68%] rounded-full border border-gold/25 opacity-70" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-12 lg:px-10">
        {/* Left Column — Text & Copy + Micro-Metrics */}
        <div className="text-left space-y-4 pt-2 sm:pt-4">
          {/* Real-time Live Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>LIVE • Troupe Accepting Bookings for 2026/27</span>
          </motion.div>

          {/* Eyebrow Tag & Main Title */}
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-gold mb-1.5">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>MT EVENTS · Vizag, Andhra Pradesh</span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="font-playfair text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[3.3rem] tracking-tight"
            >
              Crafting Extraordinary <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-gold to-yellow-500 font-serif italic">
                Dance Moments.
              </span>
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-serif text-2xl font-medium italic text-gold md:text-3xl"
          >
            Creating Lasting Impressions.
          </motion.p>

          {/* Body Text */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="max-w-lg font-poppins text-sm sm:text-base leading-relaxed text-charcoal"
          >
            MT EVENTS delivers breathtaking dance performances — village festival folk dance,
            wedding sangeets, cinematic stage shows & cultural programs across Andhra Pradesh & Telangana.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="pt-2 flex flex-wrap items-center gap-3.5"
          >
            <button onClick={() => navigate('/gallery')} className="btn-primary">
              <span>View Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button onClick={() => navigate('/services')} className="btn-ghost">
              Our Dance Shows
            </button>
          </motion.div>

          {/* Micro Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="pt-4 grid grid-cols-3 gap-3 border-t border-gold/20"
          >
            {[
              { icon: Award, label: '10+ Years', desc: 'Stage Legacy' },
              { icon: Users, label: '50+ Dancers', desc: 'Pro Troupe' },
              { icon: Trophy, label: '100% Wow', desc: 'Satisfaction' },
            ].map((m) => (
              <div key={m.label} className="text-left font-poppins">
                <div className="flex items-center gap-1.5 text-navy font-bold text-xs sm:text-sm">
                  <m.icon className="h-3.5 w-3.5 text-gold shrink-0" />
                  <span>{m.label}</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">{m.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Column — Ultra-Modern Action Arch Stage Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.75 }}
          className="relative mx-auto w-full max-w-[540px] lg:max-w-none pt-2 sm:pt-4"
        >
          {/* Pulsing Stage Light Aura Behind Arch */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-6 -top-6 h-72 w-72 rounded-full bg-gradient-to-br from-gold/30 via-amber-500/15 to-transparent blur-3xl animate-pulse z-0"
          />

          {/* Outer Gold Arch Accent Ring */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-4 -top-3 bottom-3 right-4 rounded-tl-[200px] sm:rounded-tl-[260px] lg:rounded-tl-[300px] rounded-br-[60px] border-4 border-gold/50 shadow-[0_0_35px_rgba(234,179,8,0.25)] z-0 hidden sm:block"
          />

          {/* Main Hero Image Container with Sweeping Arch Curve & Dynamic Motion */}
          <div className="relative overflow-hidden rounded-tl-[180px] sm:rounded-tl-[240px] lg:rounded-tl-[270px] rounded-tr-[28px] rounded-bl-[28px] rounded-br-[60px] border-4 border-gold/40 shadow-2xl h-[380px] sm:h-[440px] lg:h-[480px] w-full mx-auto group bg-navy z-10">
            <img
              src={main.src}
              alt={main.alt}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
            />

            {/* Dynamic Light Beam Sweep Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

            {/* Stage Spotlight Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent" />

            {/* Top Right Floating Award Badge */}
            <div className="absolute top-5 right-5 text-right z-20">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy shadow-xl border border-gold-light">
                <Star className="h-3.5 w-3.5 fill-navy text-navy" />
                <span>Vizag's #1 Troupe</span>
              </span>
            </div>

            {/* Bottom Left Floating Interactive Troupe Card */}
            <div className="absolute bottom-6 left-6 right-6 text-left z-20 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-2xl bg-navy/90 border border-gold/40 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gold shadow-2xl backdrop-blur-md">
                <Sparkles className="h-4 w-4 text-gold animate-spin" style={{ animationDuration: '8s' }} />
                <div>
                  <p className="text-white text-xs font-bold">500+ Stage Shows</p>
                  <p className="text-[10px] text-gold-light font-normal">AP & Telangana Coverage</p>
                </div>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



