import { motion } from 'framer-motion';
import { MessageSquareText, Edit3, Settings, Award } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: MessageSquareText,
    title: 'Consult & Plan',
    desc: 'We understand your vision, requirements and objectives.',
  },
  {
    step: '02',
    icon: Edit3,
    title: 'Design & Proposal',
    desc: 'We craft a customized plan and creative concept.',
  },
  {
    step: '03',
    icon: Settings,
    title: 'Execute Flawlessly',
    desc: 'Our expert team brings every detail to life with precision.',
  },
  {
    step: '04',
    icon: Award,
    title: 'Celebrate & Cherish',
    desc: 'You enjoy the moment; we handle the rest.',
  },
];

export default function HowWeWork() {
  return (
    <section className="section-pad bg-white border-t border-gold/20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        {/* Eyebrow Line & Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-gold" />
            <span className="font-poppins text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">
              HOW WE WORK
            </span>
            <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-gold" />
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight">
            A Seamless Experience, <br className="hidden sm:block" />
            <span className="text-gold italic font-serif">From Start to Finish</span>
          </h2>
        </div>

        {/* 4 Step Timeline Process */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 items-start">
          
          {/* Connecting Horizontal Gold Line (Desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-gold/30 via-gold to-gold/30 z-0" />

          {STEPS.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              {/* Circular Icon with Gold Numbered Badge */}
              <div className="relative mb-6">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-white border-2 border-gold/40 text-gold shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:border-navy group-hover:text-navy">
                  <s.icon className="h-8 w-8 stroke-[1.5]" />
                </div>
                
                {/* Gold Number Pill */}
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-gold px-2.5 py-0.5 font-poppins text-[11px] font-bold text-navy shadow-md">
                  {s.step}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-playfair text-xl font-bold text-navy mb-2 leading-snug">
                {s.title}
              </h3>
              <p className="font-poppins text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xs font-medium">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
