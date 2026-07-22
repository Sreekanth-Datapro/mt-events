import { motion } from 'framer-motion';
import { Instagram, Facebook, Youtube } from 'lucide-react';
import { CONTACT } from '../data/content';

const SOCIAL = [
  { icon: Instagram, href: CONTACT.instagramUrl, label: 'Instagram' },
  { icon: Facebook, href: CONTACT.facebookUrl, label: 'Facebook' },
  { icon: Youtube, href: CONTACT.youtubeUrl, label: 'YouTube' },
];

export default function SocialSidebar() {
  return (
    <motion.aside
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
    >
      {SOCIAL.map((s, i) => (
        <motion.a
          key={s.label}
          href={s.href}
          target={s.href.startsWith('http') ? '_blank' : undefined}
          rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
          aria-label={s.label}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.1 + i * 0.1 }}
          whileHover={{ scale: 1.1 }}
          className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 bg-white text-navy shadow-card transition-colors hover:border-gold hover:bg-navy hover:text-gold"
        >
          <s.icon className="h-4 w-4" />
        </motion.a>
      ))}
    </motion.aside>
  );
}
