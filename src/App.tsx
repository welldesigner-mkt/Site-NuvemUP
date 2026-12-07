import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhyNuvemUpSection } from './components/WhyNuvemUpSection';
import { ComparisonSection } from './components/ComparisonSection';
import { IntegrationsSection } from './components/IntegrationsSection';
import { BenefitsSection } from './components/BenefitsSection';
import { SecuritySection } from './components/SecuritySection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { BottomCtaSection } from './components/BottomCtaSection';
import { Footer } from './components/Footer';

const LoginView = lazy(() =>
  import('./components/LoginView').then((mod) => ({ default: mod.LoginView }))
);
const ServerConfiguratorView = lazy(() =>
  import('./components/ServerConfiguratorView').then((mod) => ({
    default: mod.ServerConfiguratorView,
  }))
);

type AppPage = 'site' | 'login' | 'configurator';

const TRACKED_SECTIONS = ['por-que', 'beneficios', 'planos', 'integracoes', 'faq'];

function getInitialPage(): AppPage {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const view = params.get('view');
    if (view === 'login' || window.location.pathname === '/login') {
      return 'login';
    }
    if (view === 'configurador' || params.has('calc')) {
      return 'configurator';
    }
  }
  return 'site';
}

function ViewFallback() {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-[#070A16]"
      aria-busy="true"
      aria-label="Carregando"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#B5FF7B]/30 border-t-[#B5FF7B]" />
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<AppPage>(getInitialPage);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handlePopState = () => {
      setPage(getInitialPage());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (page !== 'site') return;

    const elements = TRACKED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [page]);

  const navigateToLogin = useCallback(() => {
    setPage('login');
    window.history.pushState({}, '', '/?view=login');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateToConfigurator = useCallback(() => {
    setPage('configurator');
    window.history.pushState({}, '', '/?view=configurador');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateToSite = useCallback((targetSection?: string) => {
    setPage('site');
    window.history.pushState({}, '', '/');
    if (targetSection) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetSection);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  if (page === 'login') {
    return (
      <MotionConfig reducedMotion="user">
        <main>
          <Suspense fallback={<ViewFallback />}>
            <LoginView onBackToSite={() => navigateToSite()} />
          </Suspense>
        </main>
      </MotionConfig>
    );
  }

  if (page === 'configurator') {
    return (
      <MotionConfig reducedMotion="user">
        <main>
          <Suspense fallback={<ViewFallback />}>
            <ServerConfiguratorView onBackToPlans={() => navigateToSite('planos')} />
          </Suspense>
        </main>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070A16] text-white">
        <Navbar
          activeSection={activeSection}
          onNavigateLogin={navigateToLogin}
          onScrollToSection={scrollToSection}
        />

        <main>
          <HeroSection onStartJourney={() => scrollToSection('planos')} />
          <WhyNuvemUpSection onMigrateClick={() => scrollToSection('planos')} />
          <ComparisonSection />
          <IntegrationsSection />
          <BenefitsSection onExploreFeatures={() => scrollToSection('seguranca')} />
          <SecuritySection />
          <PricingSection
            onProceedToLogin={navigateToLogin}
            onOpenConfigurator={navigateToConfigurator}
          />
          <FaqSection />
          <BottomCtaSection onBuildServer={navigateToConfigurator} />
        </main>

        <Footer
          onNavigateLogin={navigateToLogin}
          onOpenConfigurator={navigateToConfigurator}
        />
      </div>
    </MotionConfig>
  );
}
