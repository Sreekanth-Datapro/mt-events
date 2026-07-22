import { Instagram, Facebook, Youtube, MessageCircle, MapPin, Phone, Mail, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { useQuote } from '../context/QuoteContext';
import { CONTACT } from '../data/content';

type Page = 'home' | 'about' | 'services' | 'gallery' | 'contact';

const quickLinks: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Services', page: 'services' },
  { label: 'Gallery', page: 'gallery' },
  { label: 'Contact', page: 'contact' },
];

const danceLinks = [
  'Village Festival Dance', 'Traditional Folk Dance', 'Cinematic Dance Shows',
  'College Fest Dance', 'Wedding Sangeet', 'Flash Mob Performances',
];

export default function Footer() {
  const { openQuote } = useQuote();
  const navigate = useNavigate();
  const go = (page: Page) => navigate(page === 'home' ? '/' : `/${page}`);

  return (
    <footer className="relative border-t border-gold/20 bg-navy px-6 py-16 text-warm md:px-10 lg:px-20">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo variant="light" />
          <p className="font-poppins text-sm text-warm/80">
            MT EVENTS — crafting extraordinary dance moments across Pathavalasa, Anakapalli, Andhra Pradesh & Telangana.
          </p>
          <div className="flex gap-3">
            {[
              { icon: Instagram, href: CONTACT.instagramUrl, label: 'Instagram' },
              { icon: Facebook, href: CONTACT.facebookUrl, label: 'Facebook' },
              { icon: Youtube, href: CONTACT.youtubeUrl, label: 'YouTube' },
              { icon: MessageCircle, href: `https://wa.me/${CONTACT.whatsapp}`, label: 'WhatsApp' },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-gold transition-all hover:bg-gold hover:text-navy"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-playfair text-sm font-bold uppercase tracking-widest text-gold">Quick Links</h4>
          <ul className="mt-4 space-y-2.5">
            {quickLinks.map((l) => (
              <li key={l.page}>
                <button onClick={() => go(l.page)} className="font-poppins text-sm text-warm/80 transition-colors hover:text-gold">
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-playfair text-sm font-bold uppercase tracking-widest text-gold">Dance Shows</h4>
          <ul className="mt-4 space-y-2.5">
            {danceLinks.map((s) => (
              <li key={s}>
                <button onClick={() => go('services')} className="font-poppins text-sm text-warm/80 transition-colors hover:text-gold">
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-playfair text-sm font-bold uppercase tracking-widest text-gold">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-warm/80">
            <li>
              <a href="/contact" className="flex items-start gap-3 transition-all hover:text-gold hover:translate-x-1">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{CONTACT.location}</span>
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT.phoneRaw}`} className="flex items-center gap-3 transition-all hover:text-gold hover:translate-x-1">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>{CONTACT.phone}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 transition-all hover:text-gold hover:translate-x-1">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span>{CONTACT.email}</span>
              </a>
            </li>
          </ul>
          <button onClick={openQuote} className="mt-5 inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-2.5 font-poppins text-xs font-semibold uppercase tracking-wider text-navy transition-colors hover:bg-gold-light">
            <Send className="h-4 w-4" /> Book A Show
          </button>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-gold/20 pt-6 text-center text-xs text-warm/60 md:flex-row md:text-left">
        <p>© {new Date().getFullYear()} MT EVENTS. All rights reserved.</p>
        <p>Crafting Extraordinary Dance Moments</p>
      </div>
    </footer>
  );
}
