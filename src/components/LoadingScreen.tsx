import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import Logo from './Logo';

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const dur = 400; // Ultra-fast 400ms load screen transition for instant startup feel
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      setProgress(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setDone(true);
        onDone();
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-warm"
        >
          <div className="flex flex-col items-center gap-8 px-6">
            <Logo />
            <div className="relative h-1 w-56 overflow-hidden rounded-full bg-navy/10">
              <motion.div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-navy to-gold"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="font-poppins text-xs uppercase tracking-widest text-charcoal">
              {progress}% · MT EVENTS
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
