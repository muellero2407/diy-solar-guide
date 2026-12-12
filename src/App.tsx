/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SectionFoundations } from './components/SectionFoundations';
import { SectionLegal } from './components/SectionLegal';
import { SectionMontage } from './components/SectionMontage';
import { SectionToolsAndBuying } from './components/SectionToolsAndBuying';
import { SectionBlogProjects } from './components/SectionBlogProjects';
import { SectionInquiryForm } from './components/SectionInquiryForm';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { trackAnalyticsEvent } from './utils/analytics';

function detectInitialAdminView(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('admin') === '1' || window.location.hash === '#admin';
}

function resolveSectionName(el: HTMLElement | null): string {
  if (!el) return 'seite';
  const section = el.closest('section[id], header, footer');
  if (!section) return 'seite';
  if (section.tagName.toLowerCase() === 'header') return 'navigation';
  if (section.tagName.toLowerCase() === 'footer') return 'footer';
  return section.getAttribute('id') || 'seite';
}

export default function App() {
  const [showAdmin, setShowAdmin] = useState<boolean>(detectInitialAdminView);
  const visitLoggedRef = useRef(false);

  // Sync URL hash changes (#admin)
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setShowAdmin(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Log public page visit once per load
  useEffect(() => {
    if (showAdmin || visitLoggedRef.current) return;
    visitLoggedRef.current = true;
    void trackAnalyticsEvent({
      eventType: 'page_visit',
      targetLabel: document.title || 'PV-Ratgeber Startseite',
      targetUrl: window.location.pathname || '/',
      section: 'startseite',
    });
  }, [showAdmin]);

  // Delegated tracking for affiliate links, inquiry links, and external tools
  useEffect(() => {
    if (showAdmin) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      const rawText = (anchor.textContent || '').replace(/\s+/g, ' ').trim();
      const label = rawText || anchor.getAttribute('aria-label') || href;
      const section = resolveSectionName(anchor);

      if (href.includes('solarhandel24.de') || anchor.rel.includes('sponsored')) {
        void trackAnalyticsEvent({
          eventType: 'affiliate_click',
          targetLabel: label,
          targetUrl: href,
          section,
        });
        return;
      }

      if (href === '#anfrage' || href.endsWith('#anfrage')) {
        void trackAnalyticsEvent({
          eventType: 'inquiry_click',
          targetLabel: label,
          targetUrl: '#anfrage',
          section,
        });
        return;
      }

      if (href.includes('re.jrc.ec.europa.eu/pvg_tools')) {
        void trackAnalyticsEvent({
          eventType: 'external_tool_click',
          targetLabel: label,
          targetUrl: href,
          section,
        });
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [showAdmin]);

  const openAdmin = () => {
    setShowAdmin(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const closeAdmin = () => {
    setShowAdmin(false);
    if (window.location.hash === '#admin') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <ErrorBoundary>
      {showAdmin ? (
        <AdminDashboard onBackToSite={closeAdmin} />
      ) : (
        <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F172A]">
          <Navbar />
          <main className="flex-1">
            <HeroSection />
            <SectionFoundations />
            <SectionLegal />
            <SectionMontage />
            <SectionToolsAndBuying />
            <SectionBlogProjects />
            <SectionInquiryForm />
          </main>
          <Footer onOpenAdmin={openAdmin} />
        </div>
      )}
    </ErrorBoundary>
  );
}
