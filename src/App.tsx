import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { EnquiryProvider } from './app/EnquiryContext';
import { Loader } from './components/common/Loader';
import { CookieConsent } from './components/common/CookieConsent';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { PageTransition } from './components/layout/PageTransition';
import { GlobalEnquiryModal } from './components/forms/GlobalEnquiryModal';

import { Home } from './pages/Home';
import { Cabins } from './pages/Cabins';
import { CabinDetail } from './pages/CabinDetail';
import { Bespoke } from './pages/Bespoke';
import { About } from './pages/About';
import { HowItWorks } from './pages/HowItWorks';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';
import { NotFound } from './pages/NotFound';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/cabins" element={<PageTransition><Cabins /></PageTransition>} />
        <Route path="/cabins/:slug" element={<PageTransition><CabinDetail /></PageTransition>} />
        <Route path="/bespoke" element={<PageTransition><Bespoke /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
        <Route path="/how-it-works" element={<PageTransition><HowItWorks /></PageTransition>} />
        <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="/faq" element={<PageTransition><FAQ /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <EnquiryProvider>
        <ScrollToTop />
        <Loader />
        <div className="min-h-screen flex flex-col bg-[#F4F1E9] text-[#252A25]">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
        <GlobalEnquiryModal />
        <CookieConsent />
      </EnquiryProvider>
    </BrowserRouter>
  );
}

export default App;
