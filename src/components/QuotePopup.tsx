import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, User, Phone, Mail, Calendar, Tag, MapPin, Users, MessageSquare } from 'lucide-react';
import { DANCE_TYPES, CONTACT } from '../data/content';
import { fireConfetti } from '../utils/confetti';

type FormState = {
  name: string;
  phone: string;
  email: string;
  type: string;
  date: string;
  location: string;
  guests: string;
  message: string;
};

const EMPTY: FormState = {
  name: '', phone: '', email: '', type: '', date: '', location: '', guests: '', message: '',
};

export default function QuotePopup({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [sent, setSent] = useState(false);
  const update = (k: keyof FormState, v: string) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm(EMPTY);
      onClose();
    }, 2800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-warm shadow-regal"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 border-b border-gold/20 bg-navy px-6 py-5 md:px-8">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-warm/20 text-warm transition-colors hover:bg-warm/10"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              <p className="font-poppins text-xs font-semibold uppercase tracking-[0.25em] text-gold">MT EVENTS</p>
              <h2 className="mt-1 font-playfair text-2xl font-bold text-warm md:text-3xl">Book Your Dance Show</h2>
              <p className="mt-1 font-poppins text-sm text-warm/70">Fill in the details — we'll respond within 24 hours.</p>
            </div>

            <form onSubmit={submit} className="space-y-4 p-6 md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field icon={User} label="Full Name" placeholder="Your name" value={form.name} onChange={(v) => update('name', v)} required />
                <Field icon={Phone} label="Phone" placeholder="9177855953" type="tel" value={form.phone} onChange={(v) => update('phone', v)} required />
              </div>

              <Field icon={Mail} label="Email" placeholder="you@email.com" type="email" value={form.email} onChange={(v) => update('email', v)} required />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label">Dance Show Type</label>
                  <div className="relative">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-light" />
                    <select value={form.type} onChange={(e) => update('type', e.target.value)} required className="field-input pl-10">
                      <option value="">Select performance</option>
                      {DANCE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <Field icon={Calendar} label="Event Date" type="date" value={form.date} onChange={(v) => update('date', v)} required />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field icon={MapPin} label="Event Location" placeholder="City / Venue" value={form.location} onChange={(v) => update('location', v)} required />
                <Field icon={Users} label="Expected Audience" placeholder="e.g. 500" value={form.guests} onChange={(v) => update('guests', v)} />
              </div>

              <div>
                <label className="field-label">Additional Details</label>
                <div className="relative">
                  <MessageSquare className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-charcoal-light" />
                  <textarea
                    placeholder="Tell us about your event, theme, budget..."
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    rows={4}
                    className="field-input resize-none pl-10"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  onClick={(e) => fireConfetti(e.clientX, e.clientY)}
                  className="btn-gold flex-1"
                >
                  <Send className="h-4 w-4" /> Submit Quote Request
                </button>
                <a href={`tel:${CONTACT.phoneRaw}`} className="btn-ghost flex-1 justify-center text-center">
                  <Phone className="h-4 w-4" /> Call {CONTACT.phone}
                </a>
              </div>

              {sent && (
                <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg bg-gold/10 py-3 text-center font-poppins text-sm font-semibold text-gold">
                  ✦ Thank you! MT EVENTS will contact you shortly.
                </motion.p>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({
  icon: Icon, label, placeholder, value, onChange, type = 'text', required,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="field-label">{label}</label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-light" />
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className="field-input pl-10"
        />
      </div>
    </div>
  );
}
