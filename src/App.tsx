import { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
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
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import GalleryPage from './pages/GalleryPage';
import TestimonialsPage from './pages/TestimonialsPage';
import ContactPage from './pages/ContactPage';

type Page = 'home' | 'about' | 'services' | 'gallery' | 'testimonials' | 'contact';

const ROUTE_PAGES: Page[] = ['home', 'about', 'services', 'gallery', 'testimonials', 'contact'];

function getPageFromPath(pathname: string): Page {
  const path = pathname.replace(/^\//, '').split('/')[0];
  return path === '' || !ROUTE_PAGES.includes(path as Page) ? 'home' : (path as Page);
}

function AppShell() {
  const { theme, toggle } = useTheme();
  const location = useLocation();
  const currentPage = getPageFromPath(location.pathname);
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}

      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <SocialSidebar />

      <PageTransition pageKey={currentPage}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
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

