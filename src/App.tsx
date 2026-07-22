import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import SocialSidebar from './components/SocialSidebar';
import PageTransition from './components/PageTransition';
import LoadingScreen from './components/LoadingScreen';
import CtaBanner from './components/home/CtaBanner';
import { WhatsAppButton, BackToTop } from './components/FloatingButtons';
import { QuoteProvider } from './context/QuoteContext';
import { useTheme } from './hooks/useTheme';
import { useRoute } from './hooks/useRoute';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import GalleryPage from './pages/GalleryPage';
import TestimonialsPage from './pages/TestimonialsPage';
import ContactPage from './pages/ContactPage';

const PAGES = {
  home: HomePage,
  about: AboutPage,
  services: ServicesPage,
  gallery: GalleryPage,
  testimonials: TestimonialsPage,
  contact: ContactPage,
};

function AppShell() {
  const { theme, toggle } = useTheme();
  const route = useRoute();
  const [loading, setLoading] = useState(true);
  const Page = PAGES[route.page];

  return (
    <>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}

      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggle} current={route.page} />
      <SocialSidebar />

      <PageTransition pageKey={route.page}>
        <Page />
      </PageTransition>

      <CtaBanner />
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <QuoteProvider>
      <AppShell />
    </QuoteProvider>
  );
}

