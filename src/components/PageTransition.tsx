import { motion, AnimatePresence } from 'framer-motion';

export default function PageTransition({ pageKey, children }: { pageKey: string; children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={pageKey}
        initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
}
