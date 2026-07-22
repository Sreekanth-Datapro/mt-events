import Hero from '../components/home/Hero';
import Stats from '../components/home/Stats';
import About from '../components/home/About';
import PremiumPerformances from '../components/home/PremiumPerformances';
import Services from '../components/home/Services';
import Gallery from '../components/home/Gallery';
import TrustedBrands from '../components/home/TrustedBrands';
import PlanYourEvent from '../components/home/PlanYourEvent';
import Testimonials from '../components/home/Testimonials';

export default function HomePage() {
  return (
    <>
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

