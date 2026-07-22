import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { useQuote } from '../context/QuoteContext';

type Page = 'home' | 'about' | 'services' | 'gallery' | 'contact';

const LINKS: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Services', page: 'services' },
  { label: 'Gallery', page: 'gallery' },
  { label: 'Contact', page: 'contact' },
];

function getPageFromPath(pathname: string): Page {
  const path = pathname.replace(/^\//, '').split('/')[0];
  return path === '' || !['home', 'about', 'services', 'gallery', 'contact'].includes(path)
    ? 'home'
    : (path as Page);
}

export default function Navbar({ theme, onToggleTheme }: { theme: string; onToggleTheme: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { openQuote } = useQuote();
  const current = getPageFromPath(location.pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (p: Page) => {
    navigate(p === 'home' ? '/' : `/${p}`);
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass py-2 sm:py-2.5 shadow-lg border-b border-gold/20'
          : 'bg-warm/95 dark:bg-navy/95 backdrop-blur-md py-2.5 sm:py-3 shadow-[0_4px_20px_rgba(0,33,71,0.08)] border-b border-gold/15'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10">
        <Logo onClick={() => go('home')} />

        <div className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <button
              key={l.page}
              onClick={() => go(l.page)}
              className={`nav-link ${current === l.page ? 'nav-link-active' : ''}`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={onToggleTheme}
            className="grid h-9 w-9 place-items-center rounded-full border border-navy/10 dark:border-gold/20 text-navy dark:text-warm transition-colors hover:border-gold hover:text-gold dark:hover:text-gold"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button onClick={openQuote} className="btn-primary px-6 py-2.5 text-xs">
            Get A Quote
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onToggleTheme}
            className="grid h-9 w-9 place-items-center rounded-full border border-navy/10 dark:border-gold/20 text-navy dark:text-warm"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setOpen(true)}
            className="grid h-9 w-9 place-items-center rounded-full border border-navy/10 dark:border-gold/20 text-navy dark:text-warm"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className="fixed right-0 top-0 z-50 h-screen w-72 bg-warm dark:bg-navy-700 p-6 shadow-regal lg:hidden border-l border-gold/15"
          >
            <div className="flex items-center justify-between">
              <Logo onClick={() => go('home')} />
              <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-full border border-navy/10 dark:border-gold/20 text-navy dark:text-warm">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-8 flex flex-col gap-1">
              {LINKS.map((l, i) => (
                <motion.button
                  key={l.page}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => go(l.page)}
                  className={`rounded px-3 py-3 text-left font-poppins text-sm font-semibold uppercase tracking-wider transition-all ${
                    current === l.page ? 'border-l-2 border-gold bg-gold/5 text-gold' : 'text-navy/80 dark:text-warm/80 hover:text-navy dark:hover:text-gold'
                  }`}
                >
                  {l.label}
                </motion.button>
              ))}
              <button onClick={() => { openQuote(); setOpen(false); }} className="btn-primary mt-4 text-xs">
                Get A Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
