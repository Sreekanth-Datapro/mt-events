import { motion } from 'framer-motion';

export default function Logo({
  onClick,
  className = '',
}: {
  onClick?: () => void;
  className?: string;
  variant?: 'default' | 'light';
}) {
  return (
    <button
      onClick={onClick}
      className={`group inline-flex items-center text-left focus:outline-none transition-transform duration-300 hover:scale-105 ${className}`}
      aria-label="MT EVENTS Home"
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="relative h-14 sm:h-16 lg:h-20 w-auto shrink-0"
      >
        <img
          src="/logo.png"
          alt="MT EVENTS Logo"
          className="h-full w-auto max-w-[260px] sm:max-w-[320px] lg:max-w-[380px] object-contain drop-shadow-md"
        />
      </motion.div>
    </button>
  );
}


