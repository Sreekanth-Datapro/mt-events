import { motion } from 'framer-motion';
import {
  Users, Award, Trophy, Heart, Sparkles, PhoneCall, CheckCircle, Star,
  ShieldCheck, Flame, Zap, ArrowRight, Music, CalendarCheck, Palette, Layers
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import { CONTACT, STATS } from '../data/content';
import { useCountUp } from '../hooks/useCountUp';
import { useQuote } from '../context/QuoteContext';
import SEO from '../components/SEO';

// OUR PRINCIPLES DATA
const PRINCIPLES = [
  {
    icon: Sparkles,
    title: 'Choreographic Excellence',
    desc: 'Every step, beat, and transition is meticulously crafted and rehearsed to deliver flawless visual harmony and high artistic quality.',
  },
  {
    icon: ShieldCheck,
    title: 'Professional Discipline',
    desc: 'Our dancers exhibit strict punctuality, uniform costume standards, and professional conduct from green rooms to stage bows.',
  },
  {
    icon: Flame,
    title: 'Vibrant Costumes & Props',
    desc: 'We utilize rich custom costumes and traditional props to elevate each dance act, matching the specific theme of the event.',
  },
  {
    icon: Zap,
    title: 'Seamless Sound & Stage FX',
    desc: 'We synchronize all live performances with modern lighting, background LED displays, and custom-mixed sound files.',
  },
];

// PROCESS STEPS
const PROCESS_STEPS = [
  {
    step: '01',
    icon: CalendarCheck,
    title: 'Troupe Consultation',
    desc: 'We align on show themes, dancer counts, scheduling, location logistics, and direct performance budget criteria.',
  },
  {
    step: '02',
    icon: Palette,
    title: 'Choreography Conception',
    desc: 'Our directors design custom step sheets, sequence music mixes, and tailor costume mockups to fit the show theme.',
  },
  {
    step: '03',
    icon: Layers,
    title: 'Rigorous Rehearsal',
    desc: 'Professional dancers practice sync routines, stage entries, prop transitions, and dress previews to ensure visual perfection.',
  },
  {
    step: '04',
    icon: Music,
    title: 'Flawless Live Execution',
    desc: 'High-energy, electrifying live stage performance delivered with professional lighting synergy and audience applause.',
  },
];

const TIMELINE = [
  { year: '2020', title: 'The First Step', desc: 'MT DANCE CREW founded in Pathavalasa by MAHESH Thavineni with a vision to bring professional dance shows to every stage in Andhra Pradesh.' },
  { year: '2022', title: 'Stage Productions', desc: 'Launched full-scale stage dance productions with professional costumes and lighting choreography.' },
  { year: '2024', title: 'Sangeet Specialists', desc: 'Became the go-to team for wedding sangeet choreography across both Telugu states.' },
  { year: '2026', title: '500+ Shows Strong', desc: 'One of the most trusted professional dance crews in South India.' },
];


const ACHIEVEMENTS = [
  { icon: Trophy, value: '500+', label: 'Dance Shows Performed' },
  { icon: Heart, value: '100+', label: 'Happy Clients' },
  { icon: Award, value: '10+', label: 'Years of Experience' },
  { icon: Users, value: '50+', label: 'Trained Troupe Dancers' },
];

function Counter({ value }: { value: number }) {
  const { ref, value: v } = useCountUp(value);
  return <span ref={ref}>{v.toLocaleString()}+</span>;
}

export default function AboutPage() {
  const { openQuote } = useQuote();

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "MT EVENTS",
      "founder": "MAHESH Thavineni",
      "foundingDate": "2020",
      "foundingLocation": "Pathavalasa, Anakapalli"
    }
  };

  return (
    <>
      <SEO
        title="About Us — MT EVENTS | Professional Dance Troupe & Choreographers"
        description="Learn about MT EVENTS, founded by MAHESH Thavineni. We are a professional dance troupe delivering folk, classical & cinematic stage shows across AP & Telangana since 2020."
        canonicalUrl="https://www.mtevents.in/about"
        schemaData={aboutSchema}
      />
      <PageHero
        variant="about"
        badge="About Us • Behind The Scenes"
        title={<>Behind the Scenes -</>}
        italicTitle="Our Story & Journey."
        subtitle="Explore our team, choreographers, stage history, and 6+ years of unforgettable live stage productions across Andhra Pradesh & Telangana."
        image="/about-hero.jpg"
        actionPrimaryText="Explore Team & Journey"
        actionSecondaryText="Our Dance Shows"
      />

      {/* 1. OUR PRINCIPLES */}
      <section className="section-pad bg-warm/30">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="OUR PRINCIPLES"
            title={<>Driven by Values, <span className="text-gold italic font-serif">Defined by Excellence</span></>}
            subtitle="The core standards that guide every choreography, rehearsal, and stage performance at MT EVENTS."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-gold/25 rounded-2xl p-6 shadow-md shadow-navy/5 text-left flex flex-col justify-between hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy/5 text-gold mb-5">
                    <p.icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-playfair text-xl font-bold text-navy mb-2">{p.title}</h3>
                  <p className="font-poppins text-xs sm:text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gold/15 flex items-center gap-1 text-xs font-semibold text-gold">
                  <span>Standard of Excellence</span>
                  <CheckCircle className="h-3.5 w-3.5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OUR STORY (ONE SIDE IMAGE, ONE SIDE CONTENT) */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left Side: Story Image Showcase */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative mx-auto w-full"
            >
              <div className="relative overflow-hidden rounded-3xl border-4 border-gold/30 shadow-2xl group bg-navy">
                <img
                  src="/our-story.jpg"
                  alt="MT EVENTS - Durga Team Dance Troupe poster"
                  className="h-[460px] sm:h-[520px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />

                {/* Floating Badge Top Left */}
                <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-navy/90 border border-gold/40 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold shadow-lg backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Established 2020</span>
                </div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-6 left-6 right-6 text-left">
                  <span className="text-xs font-semibold uppercase tracking-widest text-gold-light">Stage Performance</span>
                  <h3 className="font-playfair text-2xl font-bold text-white mt-1">MT EVENTS Dance Troupe</h3>
                  <p className="font-poppins text-xs text-slate-300">Pathavalasa • K.Kotapadu • Anakapalli</p>
                </div>
              </div>

              {/* Decorative Secondary Floating Badge */}
              <div className="absolute -bottom-5 -right-5 hidden sm:flex items-center gap-3 bg-white border border-gold/30 p-4 rounded-2xl shadow-xl">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold text-navy font-bold">
                  500+
                </div>
                <div className="text-left font-poppins">
                  <p className="text-xs font-bold text-navy">Successful Shows</p>
                  <p className="text-[11px] text-slate-500">Across South India</p>
                </div>
              </div>
            </motion.div>

            {/* Right Side: Story Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-5 text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy border border-gold/30">
                <Sparkles className="h-4 w-4 text-gold" />
                <span>OUR STORY</span>
              </div>

              <h2 className="font-playfair text-3xl font-bold text-navy sm:text-4xl lg:text-4xl leading-tight">
                The Journey Behind <span className="text-gold italic font-serif">MT EVENTS</span>
              </h2>

              <div className="space-y-4 font-poppins text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>
                  MT EVENTS began with a single vision — to transform traditional and modern dance performances into unforgettable stage experiences that move people's hearts.
                </p>
                <p>
                  Founded by <strong>MAHESH Thavineni</strong> in Pathavalasa, K.Kotapadu (Anakapalli Dist), our crew started with local village festival dance shows. Through relentless dedication, creative choreography, and stage energy, we expanded into one of South India's most trusted dance troupes.
                </p>
                <p>
                  Today, our troupe features <strong>50+ professional choreographers and dancers</strong> who perform for grand wedding sangeets, college mega-fests, village festivals, and corporate productions across Andhra Pradesh and Telangana.
                </p>
              </div>

              {/* Key Values List */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                {[
                  '10+ Years of Stage Legacy',
                  '500+ Successful Performances',
                  'Folk, Classical & Modern Styles',
                  'Full Costume & Prop Support',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 font-poppins text-xs sm:text-sm font-semibold text-navy">
                    <CheckCircle className="h-4 w-4 text-gold shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div className="pt-3">
                <button
                  onClick={openQuote}
                  className="btn-gold px-7 py-3 text-xs md:text-sm font-bold shadow-md inline-flex items-center gap-2"
                >
                  <span>Book MT Troupe Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. MEET THE FOUNDER SECTION */}
      <section className="section-pad bg-warm/50">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Leadership"
            title={<>Meet the <span className="text-gold italic">Founder</span></>}
            subtitle="The vision and passion behind MT EVENTS and MT Dance Troupe."
          />

          <div className="grid items-center gap-10 lg:grid-cols-2">
            {/* Left Side: Founder Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative mx-auto w-full max-w-md lg:max-w-none"
            >
              <div className="relative overflow-hidden rounded-3xl border-4 border-gold/40 shadow-2xl group bg-navy">
                <img
                  src="/founder.jpg"
                  alt="MAHESH Thavineni - Founder of MT EVENTS"
                  className="h-[440px] sm:h-[480px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />

                {/* Floating Badge Top Right */}
                <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy shadow-lg">
                  <Star className="h-3.5 w-3.5 fill-navy" />
                  <span>Founder & Director</span>
                </div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-6 left-6 right-6 text-left">
                  <h3 className="font-playfair text-2xl font-bold text-white">MAHESH Thavineni</h3>
                  <p className="font-poppins text-sm text-gold-light font-medium">MT EVENTS • Pathavalasa, Anakapalli (D)</p>
                </div>
              </div>
            </motion.div>

            {/* Right Side: Founder Matter & Bio */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-5 text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy border border-gold/30">
                <Sparkles className="h-4 w-4 text-gold" />
                <span>Leader & Master Choreographer</span>
              </div>

              <h3 className="font-playfair text-3xl font-bold text-navy sm:text-4xl">
                Passionate About Bringing Stage Dreams To Life
              </h3>

              <div className="space-y-4 font-poppins text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>
                  <strong>MAHESH Thavineni</strong> is the Founder and Lead Director of <strong>MT EVENTS</strong>, one of Andhra Pradesh and Telangana's premier professional dance troupes. With over a decade of dedicated choreography experience, MAHESH Thavineni has transformed traditional and modern dance shows into mesmerizing stage spectacles.
                </p>
                <p>
                  Under his leadership, MT EVENTS has executed <strong>500+ successful performances</strong> — ranging from vibrant village festival folk dances to high-energy wedding sangeets, college fest flash mobs, and corporate cultural shows.
                </p>
                <p>
                  MAHESH Thavineni's philosophy centers on precision choreography, rich costumes, and intense stage energy that engages every member of the audience.
                </p>
              </div>

              {/* Highlights List */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                {[
                  '500+ Live Shows Executed',
                  'Folk, Classical & Cinematic',
                  'Professional Troupe Dancers',
                  'Coverage across AP & Telangana',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 font-poppins text-xs sm:text-sm font-semibold text-navy">
                    <CheckCircle className="h-4 w-4 text-gold shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Contact & CTA Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button onClick={openQuote} className="btn-gold px-7 py-3 text-xs md:text-sm font-bold shadow-md">
                  Book Troupe with MAHESH Thavineni
                </button>
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border-2 border-navy text-navy font-poppins text-xs md:text-sm font-bold uppercase tracking-wider hover:bg-navy hover:text-white transition-all"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Call: {CONTACT.phone}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. OUR PROCESS */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="OUR PROCESS"
            title={<>A Seamless Journey From <span className="text-gold italic font-serif">Idea to Reality</span></>}
            subtitle="Our step-by-step approach ensures stress-free planning, custom choreography, and spectacular live execution."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((ps, i) => (
              <motion.div
                key={ps.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative bg-white border border-gold/25 rounded-2xl p-6 shadow-md shadow-navy/5 text-left flex flex-col justify-between hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-gold font-playfair text-lg font-bold">
                      {ps.step}
                    </span>
                    <ps.icon className="h-6 w-6 text-gold/60" />
                  </div>

                  <h3 className="font-playfair text-xl font-bold text-navy mb-2">{ps.title}</h3>
                  <p className="font-poppins text-xs sm:text-sm text-slate-600 leading-relaxed">{ps.desc}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-gold/15 flex items-center justify-between text-xs font-semibold text-gold">
                  <span>Step {i + 1} of 4</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS COUNTER */}
      <section className="section-pad pt-0">
        <SectionHeading eyebrow="Achievements" title={<>Numbers That <span className="text-gold italic font-playfair">Move</span></>} />
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-gold/20 shadow-md rounded-2xl p-6 text-center"
            >
              <a.icon className="mx-auto h-10 w-10 text-gold" />
              <p className="mt-3 font-playfair text-3xl font-bold text-navy">
                {typeof STATS[i]?.value === 'number' ? <Counter value={STATS[i].value} /> : a.value}
              </p>
              <p className="mt-1 font-poppins text-sm text-slate-600 font-medium">{a.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section-pad pt-0">
        <SectionHeading eyebrow="Our Journey" title={<>The <span className="text-gold italic font-playfair">Timeline</span></>} />
        <div className="mx-auto max-w-4xl">
          {TIMELINE.map((t, i) => (
            <motion.div
              key={t.year}
              initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative mb-8 flex gap-6 text-left"
            >
              <div className="flex flex-col items-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-navy font-playfair text-xs font-bold text-gold shadow-md">
                  {t.year}
                </span>
                {i < TIMELINE.length - 1 && <span className="mt-2 h-full w-0.5 flex-1 bg-gold/40" />}
              </div>
              <div className="bg-white border border-gold/20 shadow-md flex-1 rounded-2xl p-6">
                <h3 className="font-playfair text-lg font-bold text-navy">{t.title}</h3>
                <p className="mt-2 font-poppins text-sm text-slate-700">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </>
  );
}


