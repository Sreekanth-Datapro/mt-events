import { motion } from 'framer-motion';
import {
  Users, Lightbulb, Sparkles, Camera, Music, Clock, Smile, type LucideIcon,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SectionHeading from '../../components/SectionHeading';

const FEATURES: { title: string; icon: LucideIcon }[] = [
  { title: 'Pro Choreographers', icon: Users },
  { title: 'Custom Choreography', icon: Lightbulb },
  { title: 'Classical & Modern', icon: Music },
  { title: 'Stage Presence', icon: Sparkles },
  { title: 'Costume & Styling', icon: Camera },
  { title: 'Group & Solo Acts', icon: Music },
  { title: 'Rehearsal Support', icon: Clock },
  { title: 'Audience Wow Factor', icon: Smile },
];

const COLLAGE = [
  { src: 'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=800', cls: 'col-span-2 row-span-2', title: 'Stage Show' },
  { src: 'https://images.pexels.com/photos/2110951/pexels-photo-2110951.jpeg?auto=compress&cs=tinysrgb&w=600', cls: '', title: 'Folk Dance' },
  { src: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600', cls: '', title: 'Group Act' },
  { src: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600', cls: 'col-span-2', title: 'Classical Dance' },
];

export default function About() {
  const navigate = useNavigate();

  return (
    <section id="about" className="relative section-pad bg-warm-100">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="About MT EVENTS"
            title={<>Crafting Dance Since <span className="gradient-text">2020</span></>}
            center={false}
          />
          <p className="font-poppins text-base text-charcoal">
            MT EVENTS is a passionate professional dance team delivering energetic, creative, and unforgettable stage performances across South India.
          </p>
          <p className="mt-4 font-poppins text-base text-charcoal">
            From village festival folk dance to cinematic stage productions — we blend tradition, creativity, and modern choreography.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="card-regal flex items-center gap-3 p-3.5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy/5 text-gold">
                  <f.icon className="h-5 w-5" />
                </span>
                <span className="font-poppins text-sm font-medium text-navy">{f.title}</span>
              </motion.div>
            ))}
          </div>

          <button onClick={() => navigate('/about')} className="btn-primary mt-9 text-xs">
            Our Story
          </button>
        </div>

        <div className="grid auto-rows-[140px] grid-cols-3 gap-3">
          {COLLAGE.map((c, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative overflow-hidden rounded-lg border border-gold/20 ${c.cls}`}
            >
              <img src={c.src} alt={c.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
              <figcaption className="absolute bottom-3 left-3 font-playfair text-sm font-bold text-warm">{c.title}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
