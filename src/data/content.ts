import {
  Music, Theater, Sparkles, GraduationCap, PartyPopper, Star, Flame, type LucideIcon,
} from 'lucide-react';

export const CONTACT = {
  phone: '9177855953',
  phoneRaw: '+919177855953',
  email: 'thavinenimahesh0@gmail.com',
  location: 'Pathavalasa, K.Kotapadu(M), Anakapalli(D), Andhra Pradesh, India',
  whatsapp: '919177855953',
  instagram: 'su52925',
  instagramUrl: 'https://www.instagram.com/su52925',
  youtubeUrl: 'https://www.youtube.com/@MTEvents',
  facebookUrl: 'https://www.facebook.com/share/p/189ossXfB8/',
};

export const DANCE_TYPES = [
  'Village Festival Dance', 'Traditional Folk Dance', 'Cinematic Dance Show',
  'College Fest Dance', 'Cultural Dance Program', 'Stage Dance Show',
  'Wedding Sangeet Dance', 'Flash Mob', 'Solo Performance', 'Other',
];

export const HERO_IMAGES = [
  { src: '/hero-main.jpg', alt: 'MT EVENTS Grand Auditorium Stage Show' },
  { src: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Folk dance troupe' },
  { src: 'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Live concert dance' },
  { src: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Wedding sangeet dance' },
];

export const PREMIUM_SHOW = {
  image: '/premium-performance.jpg',
  title: 'Premium Performances',
  highlights: [
    'Professional choreographers & trained dancers',
    'Custom costumes, props & stage setup',
    'Folk, classical, cinematic & fusion styles',
    'Village festivals to grand wedding sangeets',
    '500+ successful shows across AP & Telangana',
  ],
};

export type Service = {
  id: string;
  title: string;
  icon: LucideIcon;
  desc: string;
  image: string;
  dance?: boolean;
};

export const SERVICES: Service[] = [
  { id: 'private-celebration', title: 'Private Celebration & Gala Dance', icon: Sparkles, desc: 'Exclusive ballroom dance performances, live band entertainment & private party celebrations.', image: '/private-celebration.jpg', dance: true },
  { id: 'village-festival', title: 'Jatara & Village Festival Dance', icon: PartyPopper, desc: 'High-energy folk and temple festival dance shows with traditional costumes & drummers.', image: '/jatara-folk.jpg', dance: true },
  { id: 'traditional-folk', title: 'Dappu & Lambadi Folk Dance', icon: Music, desc: 'Authentic Kuchipudi, Dappu, Lambadi, and regional folk dance performances.', image: '/dappu-lambadi.jpg', dance: true },
  { id: 'wedding-sangeet', title: 'Royal Wedding & Sangeet Dance', icon: Star, desc: 'Custom choreographed sangeet performances for brides, grooms, and family groups.', image: '/royal-sangeet.jpg', dance: true },
  { id: 'stage-shows', title: 'Grand Auditorium Stage Shows', icon: Theater, desc: 'Full-scale stage productions with professional LED lighting, costumes, and choreography.', image: '/auditorium-show.jpg', dance: true },
  { id: 'marriage-events', title: 'Marriage Sangeet & Event Shows', icon: Theater, desc: 'Cinematic Bollywood & Tollywood-style choreographed dance productions.', image: '/marriage-events.jpg', dance: true },
  { id: 'birthday-celebration', title: 'Birthday Stage Dance Shows', icon: Sparkles, desc: 'Fairytale theme birthday party dance acts, marquee stage setups & children choreography.', image: '/birthday-events.jpg', dance: true },
  { id: 'college-fest', title: 'College Fest & Flash Mobs', icon: GraduationCap, desc: 'Competition-ready group performances and surprise flash mobs for mega college fests.', image: '/hero-main.jpg', dance: true },
  { id: 'cultural-programs', title: 'Cultural Dance Programs', icon: Sparkles, desc: 'Elegant classical and semi-classical dance programs for cultural festivals.', image: '/our-story.jpg', dance: true },
  { id: 'solo-performance', title: 'Live Stage Premium Acts', icon: Flame, desc: 'Captivating solo acts — classical, contemporary, or fusion — tailored to your event.', image: '/premium-performance.jpg', dance: true },
];

export type GalleryItem = {
  id: number;
  category: string;
  src: string;
  title: string;
};

export const GALLERY_CATEGORIES = [
  'All',
  'Private Celebration',
  'Jatara Folk Dance',
  'Grand Auditorium Production',
  'Royal Bride & Groom Sangeet',
  'Dappu & Lambadi Folk Dance',
  'Marriage Events',
  'Birthday Celebration Dance',
];

export const GALLERY: GalleryItem[] = [
  { id: 1, category: 'Private Celebration', src: '/private-celebration.jpg', title: 'Ballroom Gala Private Celebration' },
  { id: 2, category: 'Jatara Folk Dance', src: '/jatara-folk.jpg', title: 'Jatara Temple Festival Folk Dance' },
  { id: 3, category: 'Grand Auditorium Production', src: '/auditorium-show.jpg', title: 'Grand Auditorium Stage Production' },
  { id: 4, category: 'Royal Bride & Groom Sangeet', src: '/royal-sangeet.jpg', title: 'Royal Bride & Groom Sangeet Night' },
  { id: 5, category: 'Dappu & Lambadi Folk Dance', src: '/dappu-lambadi.jpg', title: 'Dappu & Lambadi Traditional Folk Dance' },
  { id: 6, category: 'Marriage Events', src: '/marriage-events.jpg', title: 'Grand Marriage Sangeet Dance Performance' },
  { id: 7, category: 'Birthday Celebration Dance', src: '/birthday-events.jpg', title: 'Fairytale Birthday Stage Dance Show' },
  { id: 8, category: 'Jatara Folk Dance', src: '/our-story.jpg', title: 'Durga Team Live Stage Show' },
  { id: 9, category: 'Grand Auditorium Production', src: '/hero-main.jpg', title: 'MT EVENTS Stage Showreel' },
  { id: 10, category: 'Marriage Events', src: '/contact-hero.jpg', title: 'Stage Booking & Choreography' },
  { id: 11, category: 'Royal Bride & Groom Sangeet', src: '/premium-performance.jpg', title: 'Live On Stage Premium Performance' },
];

export type Testimonial = { name: string; role: string; text: string; rating: number; avatar: string };

export const TESTIMONIALS: Testimonial[] = [
  { name: 'Lakshmi Prasad', role: 'College Fest Organizer', text: 'MT EVENTS delivered the most electrifying group performance our college has ever seen. The choreography, costumes, and stage presence were absolutely world-class.', rating: 5, avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Srikanth Reddy', role: 'Village Festival Host', text: 'Our temple festival dance show was the talk of the village for weeks. The folk dance troupe brought so much energy and authenticity to the stage.', rating: 5, avatar: 'https://images.pexels.com/photos/220457/pexels-photo-220457.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Ananya Sharma', role: 'Wedding Sangeet Client', text: 'They choreographed our entire family for the sangeet — even our grandparents nailed it! Professional, patient, and incredibly creative choreographers.', rating: 5, avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Ravi Kumar', role: 'Corporate Cultural Event', text: 'The classical dance program they curated for our annual day was elegant and mesmerizing. Every movement was perfectly synchronized.', rating: 5, avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Priya Nair', role: 'Stage Show Producer', text: 'From rehearsal to final bow, MT EVENTS handled everything flawlessly. Their stage dance show left the entire audience on their feet.', rating: 5, avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Mahesh Babu', role: 'Flash Mob Client', text: 'The surprise flash mob at our product launch was pure magic. Perfect timing, perfect energy — our guests are still talking about it.', rating: 5, avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=200' },
];

export const STATS = [
  { label: 'Dance Shows Performed', value: 500, suffix: '+' },
  { label: 'Happy Clients', value: 100, suffix: '+' },
  { label: 'Years of Dance', value: 10, suffix: '+' },
  { label: 'Professional Dancers', value: 50, suffix: '+' },
];

export const FEATURES = [
  { title: 'Pro Choreographers', icon: 'Users' },
  { title: 'Custom Choreography', icon: 'Lightbulb' },
  { title: 'Classical & Modern', icon: 'Music' },
  { title: 'Stage Presence', icon: 'Sparkles' },
  { title: 'Costume Design', icon: 'Camera' },
  { title: 'Group & Solo Acts', icon: 'Music' },
  { title: 'Rehearsal Support', icon: 'Clock' },
  { title: 'Audience Wow Factor', icon: 'Smile' },
];

export const FAQS = [
  { q: 'What types of dance shows does MT EVENTS perform?', a: 'We specialize in village festival dance, folk & classical performances, cinematic dance shows, college fest acts, wedding sangeet choreography, flash mobs, solo performances, and full stage productions.' },
  { q: 'Which areas do you cover?', a: 'We perform across Andhra Pradesh and Telangana — Hyderabad, Vijayawada, Visakhapatnam, Guntur, Tirupati, and 250+ cities.' },
  { q: 'Can you customize dance packages to our budget?', a: 'Yes. We offer flexible packages from intimate solo acts to grand troupe performances — tailored to your event size and budget.' },
  { q: 'Do you provide choreographers and dancers?', a: 'Absolutely. Our roster includes professional choreographers, solo dancers, group troupes, and classical artists — all included in our service.' },
  { q: 'How early should we book a dance show?', a: 'For large stage productions and sangeet choreography, book 2–3 months ahead. Smaller performances can often be arranged within 2–4 weeks.' },
];
