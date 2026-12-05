import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { SiteFooter } from './components/SiteFooter';
import { CertificateModal } from './components/CertificateModal';
import { APPLE_EASE, ScrollProgressBar } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { CapabilitiesIndexPage } from './pages/CapabilitiesIndexPage';
import { CapabilityDetailPage } from './pages/CapabilityDetailPage';
import { FacilityPage } from './pages/FacilityPage';
import { ProcessPage } from './pages/ProcessPage';
import { CredentialsPage } from './pages/CredentialsPage';
import { SparesPage } from './pages/SparesPage';
import { ContactPage } from './pages/ContactPage';
import type { CertificateItem } from './data/siteData';
import {
  normalizeRoute,
  ROUTE_META,
  type CapabilitySlug,
  type RoutePath,
} from './utils/router';

function isCapabilityDetailSlug(route: RoutePath): route is CapabilitySlug {
  return route.startsWith('/capabilities/');
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [enquiryRequirement, setEnquiryRequirement] = useState<string | undefined>(undefined);
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);

  const syncMetadata = useCallback((route: RoutePath) => {
    const meta = ROUTE_META[route];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, []);

  useEffect(() => {
    syncMetadata(currentRoute);
  }, [currentRoute, syncMetadata]);

  const scrollToHash = useCallback((hash: string) => {
    const cleanId = hash.replace(/^#/, '');
    if (!cleanId) return;

    let attempts = 0;
    const maxAttempts = 20;
    const tryScroll = () => {
      const el = document.getElementById(cleanId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      attempts += 1;
      if (attempts < maxAttempts) {
        window.setTimeout(tryScroll, 45);
      }
    };

    window.requestAnimationFrame(() => {
      window.setTimeout(tryScroll, 40);
    });
  }, []);

  useEffect(() => {
    const rawCleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const normalized = normalizeRoute(window.location.pathname);

    if (rawCleanPath === '/about') {
      window.history.replaceState({ route: '/' }, '', '/#company-profile');
      scrollToHash('company-profile');
    } else if (normalized !== window.location.pathname) {
      window.history.replaceState({ route: normalized }, '', `${normalized}${window.location.hash}`);
    }

    if (window.location.hash) {
      scrollToHash(window.location.hash);
    }

    const onPopState = () => {
      const nextRaw = window.location.pathname.replace(/\/+$/, '') || '/';
      setCurrentRoute(normalizeRoute(window.location.pathname));
      if (nextRaw === '/about') {
        scrollToHash('company-profile');
      } else if (window.location.hash) {
        scrollToHash(window.location.hash);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToHash]);

  const navigate = useCallback(
    (route: RoutePath, hash?: string) => {
      const targetUrl = hash ? `${route}#${hash}` : route;
      const currentFull = `${window.location.pathname}${window.location.hash}`;
      if (currentFull !== targetUrl) {
        window.history.pushState({ route }, '', targetUrl);
      }
      setCurrentRoute(route);

      if (hash) {
        scrollToHash(hash);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [scrollToHash]
  );

  const handleStartEnquiry = useCallback(
    (requirement?: string) => {
      setEnquiryRequirement(requirement);
      navigate('/contact');
    },
    [navigate]
  );

  const renderPage = () => {
    if (currentRoute === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentRoute === '/capabilities') {
      return (
        <CapabilitiesIndexPage onNavigate={navigate} onStartEnquiry={handleStartEnquiry} />
      );
    }
    if (isCapabilityDetailSlug(currentRoute)) {
      return (
        <CapabilityDetailPage
          slug={currentRoute}
          onNavigate={navigate}
          onStartEnquiry={handleStartEnquiry}
        />
      );
    }
    if (currentRoute === '/facility') {
      return <FacilityPage onNavigate={navigate} onStartEnquiry={handleStartEnquiry} />;
    }
    if (currentRoute === '/process') {
      return <ProcessPage onNavigate={navigate} onStartEnquiry={handleStartEnquiry} />;
    }
    if (currentRoute === '/credentials') {
      return (
        <CredentialsPage
          onNavigate={navigate}
          onInspectCertificate={setActiveCertificate}
          onStartEnquiry={handleStartEnquiry}
        />
      );
    }
    if (currentRoute === '/spares') {
      return <SparesPage onNavigate={navigate} onStartEnquiry={handleStartEnquiry} />;
    }
    return <ContactPage initialRequirement={enquiryRequirement} onNavigate={navigate} />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-brand-white text-brand-navy">
        <ScrollProgressBar />
        <Navbar currentRoute={currentRoute} onNavigate={navigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: APPLE_EASE }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <SiteFooter onNavigate={navigate} />

        <CertificateModal
          certificate={activeCertificate}
          onClose={() => setActiveCertificate(null)}
        />
      </div>
    </MotionConfig>
  );
}
