import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageCircle, ChevronDown, User, Calendar, Tag, DollarSign, MessageSquare, CheckCircle, Instagram } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import { FAQS, CONTACT } from '../data/content';
import { fireConfetti } from '../utils/confetti';
import SEO from '../components/SEO';

const DANCE_TYPES = [
  'Village Festival Dance', 'Traditional Folk Dance', 'Cinematic Dance Show',
  'College Fest Dance', 'Cultural Dance Program', 'Stage Dance Show',
  'Wedding Sangeet Dance', 'Flash Mob', 'Solo Performance', 'Other',
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({ name: '', phone: '', email: '', type: '', date: '', budget: '', message: '' });

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "LocalBusiness",
      "name": "MT EVENTS",
      "telephone": "+919177855953",
      "email": "thavinenimahesh0@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Pathavalasa, K.Kotapadu(M)",
        "addressLocality": "Anakapalli",
        "addressRegion": "Andhra Pradesh",
        "addressCountry": "IN"
      }
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setForm({ name: '', phone: '', email: '', type: '', date: '', budget: '', message: '' });
  };

  return (
    <>
      <SEO
        title="Contact & Troupe Booking — MT EVENTS | Hire Dance Crew"
        description="Book MT EVENTS dance troupe for your next event. Contact Founder MAHESH Thavineni for sangeet choreography, folk dances, festival shows, and stage performances."
        canonicalUrl="https://www.mtevents.in/contact"
        schemaData={contactSchema}
      />
      <PageHero
        variant="contact"
        badge="Get In Touch • Direct Booking"
        title="Let's Plan Your"
        italicTitle="Next Stage Performance."
        subtitle="Contact Founder MAHESH Thavineni and the MT EVENTS troupe for direct event bookings, performance quotes & stage shows across AP & Telangana."
        image="/contact-hero.jpg"
        actionPrimaryText="Call Troupe Director"
        actionSecondaryText="WhatsApp Booking"
        onPrimaryClick={() => window.open(`tel:${CONTACT.phoneRaw}`)}
        onSecondaryClick={() => window.open(`https://wa.me/${CONTACT.whatsapp}`)}
      />

      <section className="section-pad bg-warm/30">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          {/* Left Column — Contact Cards & Location */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
            <div className="bg-white border border-gold/30 rounded-3xl p-6 sm:p-8 shadow-xl text-left space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">Direct Troupe Contacts</span>
                <h3 className="font-playfair text-2xl font-bold text-navy mt-1">Get In Touch With Us</h3>
                <p className="font-poppins text-xs sm:text-sm text-slate-600 mt-1">Accepting bookings across Pathavalasa, K.Kotapadu(M), Anakapalli(D) & AP/Telangana.</p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Phone, label: 'Call Troupe Direct', value: CONTACT.phone, href: `tel:${CONTACT.phoneRaw}` },
                  { icon: Mail, label: 'Email Inquiry', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
                  { icon: Instagram, label: 'Instagram Profile', value: `@${CONTACT.instagram}`, href: CONTACT.instagramUrl },
                  { icon: MapPin, label: 'Troupe Headquarters', value: CONTACT.location, href: '#' },
                ].map((c) => (
                  <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noreferrer' : undefined} className="flex items-center gap-4 p-3.5 rounded-2xl bg-warm/50 border border-gold/20 transition-all hover:bg-gold/10 hover:-translate-y-0.5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy text-gold shadow-md">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-poppins text-xs font-semibold uppercase tracking-wider text-slate-500">{c.label}</p>
                      <p className="font-poppins font-bold text-sm sm:text-base text-navy">{c.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a href={`tel:${CONTACT.phoneRaw}`} className="btn-gold flex-1 py-3 text-xs md:text-sm font-bold shadow-md text-center justify-center">
                  <Phone className="h-4 w-4" /> Call: {CONTACT.phone}
                </a>
                <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border-2 border-emerald-600 bg-emerald-50 text-emerald-700 font-poppins text-xs md:text-sm font-bold uppercase tracking-wider hover:bg-emerald-600 hover:text-white transition-all shadow-sm">
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-3xl border-2 border-gold/30 shadow-xl bg-white p-2">
              <iframe
                title="MT EVENTS Pathavalasa Anakapalli Location"
                src="https://www.google.com/maps?q=K.Kotapadu,Anakapalli,Andhra+Pradesh&output=embed"
                className="h-64 w-full rounded-2xl border-0"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right Column — High-Contrast Booking Form */}
          <motion.form onSubmit={submit} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white border-2 border-gold/30 rounded-3xl p-6 sm:p-8 shadow-xl text-left space-y-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">Troupe Booking Form</span>
              <h3 className="font-playfair text-2xl font-bold text-navy mt-1">Book MT Dance Troupe</h3>
              <p className="font-poppins text-xs text-slate-600">Fill out your show requirements for an instant price quote & dancer availability.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field icon={User} placeholder="Your Full Name" value={form.name} onChange={(v) => update('name', v)} />
              <Field icon={Phone} placeholder="Phone Number" type="tel" value={form.phone} onChange={(v) => update('phone', v)} />
            </div>

            <Field icon={Mail} placeholder="Email Address" type="email" value={form.email} onChange={(v) => update('email', v)} />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="relative">
                <Tag className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/50 z-10" />
                <select
                  value={form.type}
                  onChange={(e) => update('type', e.target.value)}
                  required
                  className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 pl-11 font-poppins text-xs sm:text-sm font-semibold text-navy outline-none focus:border-navy focus:ring-2 focus:ring-navy/10 transition-all"
                >
                  <option value="" className="text-slate-500">Select Dance Show Type</option>
                  {DANCE_TYPES.map((t) => <option key={t} value={t} className="text-navy bg-white">{t}</option>)}
                </select>
              </div>
              <Field icon={Calendar} placeholder="Performance Date" type="date" value={form.date} onChange={(v) => update('date', v)} />
            </div>

            <Field icon={DollarSign} placeholder="Estimated Budget (e.g. ₹50,000)" value={form.budget} onChange={(v) => update('budget', v)} />

            <div className="relative">
              <MessageSquare className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-navy/50 z-10" />
              <textarea
                placeholder="Describe your event, venue location, dance performance requirements..."
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                rows={4}
                className="w-full resize-none rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 pl-11 font-poppins text-xs sm:text-sm font-semibold text-navy placeholder:text-slate-400 outline-none focus:border-navy focus:ring-2 focus:ring-navy/10 transition-all"
              />
            </div>

            <button type="submit" onClick={(e) => fireConfetti(e.clientX, e.clientY)} className="btn-gold w-full py-3.5 text-xs sm:text-sm font-bold shadow-lg">
              <Send className="h-4 w-4" /> Send Show Inquiry
            </button>

            {sent && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-center font-poppins text-xs font-semibold flex items-center justify-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Thank you! Founder MAHESH Thavineni and troupe team will contact you shortly.</span>
              </motion.div>
            )}
          </motion.form>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS SECTION */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-4xl space-y-8">
          <SectionHeading
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title={<>Everything You Need To Know <span className="text-gold italic font-serif">About MT EVENTS</span></>}
            subtitle="Clear answers regarding dance bookings, choreography rehearsals, pricing, and troupe logistics."
          />

          <div className="space-y-4">
            {FAQS.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white border-2 border-gold/25 hover:border-gold/60 rounded-2xl shadow-sm hover:shadow-md transition-all overflow-hidden text-left"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left focus:outline-none"
                >
                  <span className="font-playfair font-bold text-base sm:text-lg text-navy leading-snug">{f.q}</span>
                  <motion.span animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.3 }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy/5 text-gold">
                    <ChevronDown className="h-5 w-5" />
                  </motion.span>
                </button>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 border-t border-gold/15">
                        <p className="font-poppins text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">{f.a}</p>
                      </div>
                    </motion.div>
                  )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ icon: Icon, placeholder, value, onChange, type = 'text' }: { icon: React.ComponentType<{ className?: string }>; placeholder: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/50 z-10" />
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 pl-11 font-poppins text-xs sm:text-sm font-semibold text-navy placeholder:text-slate-400 outline-none focus:border-navy focus:ring-2 focus:ring-navy/10 transition-all"
      />
    </div>
  );
}
