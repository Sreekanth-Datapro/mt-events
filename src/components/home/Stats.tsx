import { motion } from 'framer-motion';
import { STATS } from '../../data/content';
import { useCountUp } from '../../hooks/useCountUp';

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, value: v } = useCountUp(value);
  return (
    <>
      <p className="font-playfair text-4xl font-bold text-warm md:text-5xl">
        <span ref={ref}>{v.toLocaleString()}</span>
        <span className="text-gold">{suffix}</span>
      </p>
      <p className="mt-2 font-poppins text-xs font-semibold uppercase tracking-wider text-warm/70">{label}</p>
    </>
  );
}

export default function Stats() {
  return (
    <section className="relative section-pad bg-navy">
      <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-lg border border-gold/25 p-6 text-center"
          >
            <Stat {...s} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
