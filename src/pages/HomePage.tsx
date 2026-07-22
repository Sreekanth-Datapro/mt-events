import Hero from '../components/home/Hero';
import Stats from '../components/home/Stats';
import About from '../components/home/About';
import PremiumPerformances from '../components/home/PremiumPerformances';
import Services from '../components/home/Services';
import Gallery from '../components/home/Gallery';
import TrustedBrands from '../components/home/TrustedBrands';
import PlanYourEvent from '../components/home/PlanYourEvent';
import Testimonials from '../components/home/Testimonials';
import SEO from '../components/SEO';

export default function HomePage() {
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.mtevents.in/#organization",
        "name": "MT EVENTS",
        "url": "https://www.mtevents.in",
        "logo": "https://www.mtevents.in/logo.png",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+919177855953",
          "contactType": "reservations",
          "areaServed": "IN"
        },
        "sameAs": [
          "https://www.instagram.com/su52925",
          "https://www.facebook.com/share/p/189ossXfB8/",
          "https://www.youtube.com/@MTEvents"
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.mtevents.in/#localbusiness",
        "name": "MT EVENTS",
        "image": "https://www.mtevents.in/premium-performance.jpg",
        "url": "https://www.mtevents.in",
        "telephone": "+919177855953",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Pathavalasa, K.Kotapadu(M)",
          "addressLocality": "Anakapalli",
          "addressRegion": "Andhra Pradesh",
          "addressCountry": "IN"
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title="MT EVENTS — Premium Live Stage Dance Shows & Performances"
        description="MT EVENTS delivers high-energy professional dance performances — village festival folk dances, wedding sangeets, cinematic stage shows & cultural events in Visakhapatnam, Andhra Pradesh & Telangana."
        keywords="MT Events, dance troupe, sangeet choreographers, folk dance Vizag, temple festival dance, Anakapalli, Pathavalasa"
        canonicalUrl="https://www.mtevents.in/"
        schemaData={homeSchema}
      />
      <Hero />
      <Stats />
      <About />
      <PremiumPerformances />
      <Services />
      <TrustedBrands />
      <Gallery />
      <PlanYourEvent />
      <Testimonials />
    </>
  );
}

