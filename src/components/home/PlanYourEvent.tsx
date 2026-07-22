import { motion } from 'framer-motion';
import { Users, Gem, CheckCircle, ArrowRight, PhoneCall } from 'lucide-react';
import { useQuote } from '../../context/QuoteContext';
import { CONTACT } from '../../data/content';

export default function PlanYourEvent() {
  const { openQuote } = useQuote();

  return (
    <section className="section-pad bg-white border-t border-gold/20 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="bg-white border-2 border-gold/30 rounded-3xl overflow-hidden shadow-2xl grid lg:grid-cols-12 items-stretch">
          
          {/* Left Column: Concert Stage Photo with Branding */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative min-h-[340px] sm:min-h-[420px] bg-navy group overflow-hidden"
          >
            <img
              src="/auditorium-show.jpg"
              alt="MT EVENTS - Live Stage Performance"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
            
            {/* Stage Branding Overlay */}
            <div className="absolute bottom-6 left-6 right-6 text-left z-10">
              <span className="font-poppins text-xs font-bold uppercase tracking-[0.25em] text-gold bg-navy/90 px-3 py-1 rounded-full border border-gold/40 shadow-md">
                MT EVENTS Troupe
              </span>
              <h4 className="font-playfair text-2xl font-bold text-white mt-2">Crafting Moments. Creating Memories.</h4>
              <p className="font-poppins text-xs text-slate-300">Live Stage Productions • Visakhapatnam & South India</p>
            </div>
          </motion.div>

          {/* Right Column: Content & Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between text-left space-y-6"
          >
            <div>
              <span className="font-poppins text-xs font-bold uppercase tracking-widest text-gold">
                Troupe Booking & Consultation
              </span>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-navy mt-1 leading-tight">
                Let's Plan Your <span className="text-gold italic font-serif">Perfect Event</span>
              </h2>
              <p className="font-poppins text-xs sm:text-sm text-slate-600 leading-relaxed mt-2 font-medium">
                Book a free consultation with Founder <strong>MAHESH Thavineni</strong> and our dance troupe experts to bring your stage vision to life.
              </p>
            </div>

            {/* Feature List Items (Matching Reference Screenshot) */}
            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-warm/60 border border-gold/30 text-gold shadow-sm">
                  <Users className="h-6 w-6 text-gold" />
                </span>
                <div>
                  <h4 className="font-playfair font-bold text-base text-navy">Experienced Team</h4>
                  <p className="font-poppins text-xs text-slate-600 mt-0.5">Skilled choreographers & dancers dedicated to perfection.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-warm/60 border border-gold/30 text-gold shadow-sm">
                  <Gem className="h-6 w-6 text-gold" />
                </span>
                <div>
                  <h4 className="font-playfair font-bold text-base text-navy">Bespoke Solutions</h4>
                  <p className="font-poppins text-xs text-slate-600 mt-0.5">Tailored dance experiences for every festival & sangeet.</p>
                </div>
              </div>
            </div>

            {/* Checkpoint highlight */}
            <div className="flex items-center gap-2 p-3 rounded-2xl bg-warm/40 border border-gold/20 font-poppins text-xs font-bold text-navy">
              <CheckCircle className="h-4 w-4 text-gold shrink-0" />
              <span>Personalized Event Planning & Full Costume Support</span>
            </div>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={openQuote}
                className="btn-gold px-7 py-3.5 text-xs sm:text-sm font-bold shadow-xl inline-flex items-center gap-2"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              
              <a
                href={`tel:${CONTACT.phoneRaw}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm border-2 border-navy text-navy font-poppins text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-navy hover:text-white transition-all shadow-sm"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Call Direct: {CONTACT.phone}</span>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
