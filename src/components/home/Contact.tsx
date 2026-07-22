import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Calendar, User, Tag, DollarSign, MessageSquare } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading';
import { fireConfetti } from '../../utils/confetti';

const DANCE_TYPES = [
  'Village Festival Dance', 'Traditional Folk Dance', 'Cinematic Dance Show',
  'College Fest Dance', 'Cultural Dance Program', 'Stage Dance Show',
  'Wedding Sangeet Dance', 'Flash Mob', 'Solo Performance', 'Other',
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', type: '', date: '', budget: '', message: '' });
  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', phone: '', email: '', type: '', date: '', budget: '', message: '' });
  };

  return (
    <section id="contact" className="relative section-pad bg-warm-100">
      <SectionHeading
        eyebrow="Book A Show"
        title={<>Get Your <span className="gradient-text">Quote</span></>}
        subtitle="Tell us about your dance show and MT EVENTS will craft an unforgettable performance."
      />

      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-5">
          <div className="card-regal p-6">
            <h3 className="font-playfair text-xl font-bold text-navy">Contact Information</h3>
            <div className="mt-5 space-y-4">
              {[
                { icon: Phone, label: 'Phone', value: '+91 90000 00000' },
                { icon: Mail, label: 'Email', value: 'hello@mtevents.com' },
                { icon: MapPin, label: 'Location', value: 'Hyderabad, Telangana, India' },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-navy text-gold">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-poppins text-xs uppercase tracking-widest text-charcoal">{c.label}</p>
                    <p className="font-playfair font-semibold text-navy">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-gold/20 p-1">
            <iframe title="MT EVENTS Location" src="https://www.google.com/maps?q=Hyderabad&output=embed" className="h-56 w-full rounded" loading="lazy" />
          </div>
        </motion.div>

        <motion.form onSubmit={submit} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="card-regal space-y-4 p-6 md:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field icon={User} placeholder="Your Name" value={form.name} onChange={(v) => update('name', v)} />
            <Field icon={Phone} placeholder="Phone" type="tel" value={form.phone} onChange={(v) => update('phone', v)} />
          </div>
          <Field icon={Mail} placeholder="Email" type="email" value={form.email} onChange={(v) => update('email', v)} />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative">
              <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-light" />
              <select value={form.type} onChange={(e) => update('type', e.target.value)} required className="field-input pl-10">
                <option value="">Dance Show Type</option>
                {DANCE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <Field icon={Calendar} placeholder="Date" type="date" value={form.date} onChange={(v) => update('date', v)} />
          </div>
          <Field icon={DollarSign} placeholder="Budget (e.g. ₹50,000)" value={form.budget} onChange={(v) => update('budget', v)} />
          <div className="relative">
            <MessageSquare className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-charcoal-light" />
            <textarea placeholder="Tell us about your dance show..." value={form.message} onChange={(e) => update('message', e.target.value)} rows={4} className="field-input resize-none pl-10" />
          </div>
          <button type="submit" onClick={(e) => fireConfetti(e.clientX, e.clientY)} className="btn-primary w-full text-xs">
            <Send className="h-4 w-4" /> Get A Quote
          </button>
          {sent && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center font-poppins text-sm font-semibold text-gold">
              ✦ Thank you! MT EVENTS will reach out shortly.
            </motion.p>
          )}
        </motion.form>
      </div>
    </section>
  );
}

function Field({ icon: Icon, placeholder, value, onChange, type = 'text' }: {
  icon: React.ComponentType<{ className?: string }>; placeholder: string; value: string; onChange: (v: string) => void; type?: string;
}) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-light" />
      <input type={type} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} required className="field-input pl-10" />
    </div>
  );
}
