import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  ATELIER_CARDS,
  SYMBIOSE_OFFERS,
  type ModalType,
  type SectionId,
} from './data/symbioseContent';
import {
  isSoundMuted,
  playTactileSound,
  setSoundMuted,
} from './utils/sound';
import { Navbar } from './components/Navbar';
import { TactileButton } from './components/TactileButton';
import { FlipCard } from './components/FlipCard';
import { MetricsBand } from './components/MetricsBand';
import { QuizFaq } from './components/QuizFaq';
import { StoreBadges } from './components/StoreBadges';
import { InfoModal } from './components/InfoModal';
import { PrivacyPage } from './components/PrivacyPage';
import { ContactPage } from './components/ContactPage';

const THEME_KEY = 'symbiose-theme';
const PRIVACY_PATH = '/confidentialite';
const CONTACT_PATH = '/contact';

type ActiveRoute = 'home' | 'privacy' | 'contact';

function getCurrentRoute(): ActiveRoute {
  if (typeof window === 'undefined') return 'home';
  const pathname = (window.location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  const hash = window.location.hash.replace(/\/+$/, '').toLowerCase();

  if (pathname === PRIVACY_PATH || hash === `#${PRIVACY_PATH}`) {
    return 'privacy';
  }
  if (pathname === CONTACT_PATH || hash === `#${CONTACT_PATH}`) {
    return 'contact';
  }
  return 'home';
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());
  const [activeSection, setActiveSection] = useState<SectionId>('atelier');
  const [modalType, setModalType] = useState<ModalType>(null);
  const [route, setRoute] = useState<ActiveRoute>(() => getCurrentRoute());
  const isPrivacyRoute = route === 'privacy';
  const isContactRoute = route === 'contact';
  const isSubpage = route !== 'home';

  const heroOrbRef = useRef<HTMLDivElement | null>(null);
  const ambientTerracottaRef = useRef<HTMLDivElement | null>(null);
  const ambientNavyRef = useRef<HTMLDivElement | null>(null);

  // Sync Tailwind v4 `.dark` class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  // Sync browser back/forward navigation & direct URL access
  useEffect(() => {
    const syncRoute = () => {
      setRoute(getCurrentRoute());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  // Update document title per route
  useEffect(() => {
    if (route === 'privacy') {
      document.title =
        "Politique de confidentialité — Symbiose · L'Atelier Officiel";
    } else if (route === 'contact') {
      document.title = 'Support — Symbiose Atelier';
    } else {
      document.title = "Symbiose · L'Atelier Officiel";
    }
  }, [route]);

  // Smooth compositor-only parallax on scroll
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const updateParallax = () => {
      const y = window.scrollY;
      if (heroOrbRef.current) {
        const clamped = Math.min(y, 900);
        heroOrbRef.current.style.transform = `translate3d(0, ${(clamped * 0.08).toFixed(2)}px, 0) scale(${(1 - clamped * 0.00012).toFixed(4)})`;
      }
      if (ambientTerracottaRef.current) {
        ambientTerracottaRef.current.style.transform = `translate3d(0, ${(y * -0.09).toFixed(2)}px, 0)`;
      }
      if (ambientNavyRef.current) {
        ambientNavyRef.current.style.transform = `translate3d(0, ${(y * 0.06).toFixed(2)}px, 0)`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isSubpage]);

  // Scroll-triggered fade & slide reveals
  useEffect(() => {
    if (isSubpage) return;
    const elements = Array.from(document.querySelectorAll('.reveal-item'));
    if (elements.length === 0) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -36px 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isSubpage]);

  // Active section observer for glass navbar highlight color
  useEffect(() => {
    if (isSubpage) return;
    const sectionIds: SectionId[] = [
      'atelier',
      'principes',
      'quiz',
      'telecharger',
    ];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { threshold: [0.22, 0.45, 0.65], rootMargin: '-18% 0px -35% 0px' },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [isSubpage]);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next) {
      // Confirm sound activation with a soft matte stone click
      window.setTimeout(() => playTactileSound('stone'), 20);
    }
  };

  const openPrivacyPage = () => {
    if (getCurrentRoute() !== 'privacy') {
      window.history.pushState({}, '', PRIVACY_PATH);
    }
    setRoute('privacy');
    setModalType(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openContactPage = () => {
    if (getCurrentRoute() !== 'contact') {
      window.history.pushState({}, '', CONTACT_PATH);
    }
    setRoute('contact');
    setModalType(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: SectionId) => {
    const performScroll = () => {
      if (id === 'accueil') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveSection('atelier');
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (isSubpage) {
      window.history.pushState({}, '', '/');
      setRoute('home');
      window.setTimeout(performScroll, 60);
      return;
    }

    performScroll();
  };

  return (
    <div className="mineral-canvas relative min-h-screen overflow-x-clip text-[var(--text-primary)]">
      {/* Subtle decorative parallax ambient light pools */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          ref={ambientTerracottaRef}
          className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full opacity-55 blur-3xl transition-opacity duration-500 dark:opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(198,123,92,0.22) 0%, transparent 70%)',
          }}
        />
        <div
          ref={ambientNavyRef}
          className="absolute top-[38%] -right-32 h-[480px] w-[480px] rounded-full opacity-50 blur-3xl transition-opacity duration-500 dark:opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(36,56,74,0.18) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Fixed Glass Navigation */}
      <Navbar
        activeSection={activeSection}
        isPrivacyRoute={isPrivacyRoute}
        isContactRoute={isContactRoute}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        isMuted={muted}
        onToggleMute={handleToggleMute}
        onNavigate={scrollToSection}
        onOpenPrivacy={openPrivacyPage}
      />

      <main className="relative z-10 pt-24 sm:pt-28 lg:pt-32">
        {isPrivacyRoute ? (
          <PrivacyPage onBackHome={() => scrollToSection('accueil')} />
        ) : isContactRoute ? (
          <ContactPage onBackHome={() => scrollToSection('accueil')} />
        ) : (
          <>
        {/* Hero Section (zero-latency visibility, immediately balanced) */}
        <section
          id="accueil"
          className="mx-auto max-w-[1220px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24 lg:px-10 lg:pt-16 lg:pb-28"
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div className="text-center lg:text-left">
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#A45D41] dark:text-[#D58C6E]">
                Élégance chromatique · 100% privé · Hors ligne
              </p>

              <h1
                className="font-editorial mt-5 text-[clamp(2.65rem,5.2vw,4.5rem)] leading-[1.06] font-medium tracking-[0.01em] text-[var(--text-primary)]"
                style={{ textWrap: 'balance' }}
              >
                L’Art de l’Harmonie,{' '}
                <span className="italic font-normal text-[#C67B5C] dark:text-[#D58C6E]">
                  à portée de main.
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-[52ch] text-[15px] leading-[1.8] font-light text-[var(--text-secondary)] sm:text-[16px] lg:mx-0">
                Symbiose n’est pas une simple application. C’est votre passeport
                vers l’élégance chromatique. Découvrez votre profil unique,
                harmonisez votre garde-robe et préservez la discrétion absolue
                de vos données.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <TactileButton
                  variant="primary"
                  size="lg"
                  sound="wood"
                  onClick={() => scrollToSection('atelier')}
                >
                  <span>Découvrir l’Atelier</span>
                  <ArrowDown className="h-4 w-4" strokeWidth={1.8} />
                </TactileButton>

                <TactileButton
                  variant="stone"
                  size="lg"
                  sound="stone"
                  onClick={() => scrollToSection('telecharger')}
                >
                  <span>Télécharger l’App</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </TactileButton>
              </div>
            </div>

            {/* Sculptural App Icon Pedestal echoing the tactile S emblem */}
            <div className="flex items-center justify-center">
              <div
                ref={heroOrbRef}
                className="relative flex aspect-square w-full max-w-[300px] items-center justify-center rounded-[42px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 sm:max-w-[340px] sm:rounded-[48px] sm:p-9"
                style={{
                  boxShadow: isDark
                    ? '0 34px 72px -24px rgba(0,0,0,0.78), inset 0 1px 0 rgba(255,255,255,0.12)'
                    : '0 32px 68px -28px rgba(31,29,26,0.28), inset 0 1px 0 rgba(255,255,255,0.78)',
                  willChange: 'transform',
                }}
              >
                {/* Inner soft mineral porcelain squircle housing the intertwined S */}
                <div
                  className="flex h-full w-full items-center justify-center overflow-hidden rounded-[30px] bg-white p-6 sm:rounded-[34px] sm:p-7"
                  style={{
                    boxShadow: isDark
                      ? '0 18px 40px -14px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.9)'
                      : '0 20px 44px -18px rgba(31,29,26,0.20), 0 2px 8px rgba(31,29,26,0.06), inset 0 1px 0 rgba(255,255,255,1)',
                  }}
                >
                  <img
                    src="/assets/aistudio/Ic_ne_App_Store_ultime_081f22eb.png"
                    alt="Monogramme Symbiose en ruban Terracotta et Bleu Nuit"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: The 3 Atelier 3D Flip Cards */}
        <section
          id="atelier"
          className="scroll-mt-24 mx-auto max-w-[1220px] px-5 py-16 sm:px-8 sm:py-22 lg:px-10"
        >
          <div className="reveal-item mx-auto max-w-[660px] text-center">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#C67B5C] dark:text-[#D58C6E]">
              Trois piliers tactiles
            </p>
            <h2
              className="font-editorial mt-3 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-medium text-[var(--text-primary)]"
              style={{ textWrap: 'balance' }}
            >
              L’univers Symbiose
            </h2>
            <p className="mt-4 text-[14px] leading-[1.75] font-light text-[var(--text-secondary)] sm:text-[15px]">
              Chaque carte se retourne au clic pour révéler les détails
              essentiels de l’application.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:gap-8">
            {ATELIER_CARDS.map((card, index) => (
              <div
                key={card.id}
                className="reveal-item h-full"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <FlipCard
                  card={card}
                  isDark={isDark}
                  onOpenPrivacy={
                    card.id === 'confidentialite' ? openPrivacyPage : undefined
                  }
                />
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Animated Gradient Progress Bars & Counters */}
        <section
          id="principes"
          className="scroll-mt-24 mx-auto max-w-[1220px] px-5 py-16 sm:px-8 sm:py-22 lg:px-10"
        >
          <div className="reveal-item mx-auto mb-12 max-w-[640px] text-center">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#24384A] dark:text-[#8FB0C9]">
              Nos engagements
            </p>
            <h2
              className="font-editorial mt-3 text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-medium text-[var(--text-primary)]"
              style={{ textWrap: 'balance' }}
            >
              La précision en quelques chiffres
            </h2>
          </div>

          <div className="reveal-item">
            <MetricsBand isDark={isDark} />
          </div>
        </section>

        {/* Section 3: Interactive Quiz-Style FAQ */}
        <section
          id="quiz"
          className="scroll-mt-24 mx-auto max-w-[1220px] px-5 py-16 sm:px-8 sm:py-22 lg:px-10"
        >
          <div className="reveal-item mx-auto mb-12 max-w-[640px] text-center">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#4B5B4D] dark:text-[#8FA890]">
              Questions fréquentes · Quiz interactif
            </p>
            <h2
              className="font-editorial mt-3 text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-medium text-[var(--text-primary)]"
              style={{ textWrap: 'balance' }}
            >
              Connaissez-vous Symbiose ?
            </h2>
            <p className="mt-4 text-[14px] leading-[1.75] font-light text-[var(--text-secondary)] sm:text-[15px]">
              Dépliez chaque accordéon et choisissez une proposition pour
              découvrir l’essentiel.
            </p>
          </div>

          <div className="reveal-item">
            <QuizFaq isDark={isDark} />
          </div>
        </section>

        {/* Section 4: Télécharger l'App */}
        <section
          id="telecharger"
          className="scroll-mt-24 mx-auto max-w-[1220px] px-5 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-28 lg:px-10"
        >
          <div
            className="reveal-item mx-auto max-w-[960px] rounded-[32px] border border-[var(--border-hairline)] px-6 py-14 text-center sm:px-10 sm:py-16"
            style={{
              background: isDark
                ? 'linear-gradient(160deg, #24201B 0%, #1C1A17 55%, #1A2128 100%)'
                : 'linear-gradient(160deg, #ECE5DA 0%, #E8E4DA 55%, #E0E4E7 100%)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center overflow-hidden rounded-[18px] border border-black/10 bg-white p-2 shadow-md">
              <img
                src="/assets/aistudio/Ic_ne_App_Store_ultime_081f22eb.png"
                alt="Icône officielle Symbiose"
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>

            <p className="text-[12px] font-medium tracking-[0.12em] text-[#A45D41] dark:text-[#D58C6E]">
              Disponible sur iOS
            </p>

            <h2
              className="font-editorial mt-3 text-[clamp(2.1rem,3.6vw,3.1rem)] leading-[1.12] font-medium text-[var(--text-primary)]"
              style={{ textWrap: 'balance' }}
            >
              Emportez l’Atelier avec vous
            </h2>

            {/* Les trois offres officielles Symbiose */}
            <div className="mx-auto mt-10 grid max-w-[820px] grid-cols-1 gap-5 md:grid-cols-3">
              {SYMBIOSE_OFFERS.map((offer) => {
                const isBronze = offer.tone === 'bronze';
                const isNavy = offer.tone === 'navy';
                const cardBg = isDark
                  ? isNavy
                    ? 'linear-gradient(155deg, #1B232B 0%, #1F1D19 100%)'
                    : isBronze
                      ? 'linear-gradient(155deg, #272018 0%, #1F1D19 100%)'
                      : 'linear-gradient(155deg, #27201C 0%, #1F1D19 100%)'
                  : isNavy
                    ? 'linear-gradient(155deg, #E2E7EB 0%, #F1EFE9 100%)'
                    : isBronze
                      ? 'linear-gradient(155deg, #EDE4D7 0%, #F4F1EA 100%)'
                      : 'linear-gradient(155deg, #EEE4DC 0%, #F4F1EA 100%)';

                const accentColor = isDark
                  ? isNavy
                    ? '#9CB8CE'
                    : isBronze
                      ? '#D8AE82'
                      : '#E2A184'
                  : isNavy
                    ? '#24384A'
                    : isBronze
                      ? '#734D2E'
                      : '#A45D41';

                return (
                  <div
                    key={offer.id}
                    className="flex flex-col justify-between rounded-[22px] border border-[var(--border-hairline)] px-6 py-7 text-center transition-transform duration-300 hover:-translate-y-0.5"
                    style={{
                      background: cardBg,
                      boxShadow: 'var(--shadow-card)',
                    }}
                  >
                    <div>
                      <h3 className="font-editorial text-[24px] leading-[1.2] font-medium text-[var(--text-primary)]">
                        {offer.name}
                      </h3>
                      <div className="mt-4 flex items-baseline justify-center gap-0.5 tabular-nums">
                        <span className="font-editorial text-[40px] leading-none font-medium text-[var(--text-primary)]">
                          {offer.price}
                        </span>
                        {offer.period && (
                          <span className="text-[13px] font-light text-[var(--text-secondary)]">
                            {offer.period}
                          </span>
                        )}
                      </div>
                    </div>
                    <p
                      className="mt-4 border-t border-[var(--border-hairline)] pt-3.5 text-[12px] font-medium tracking-[0.04em]"
                      style={{ color: accentColor }}
                    >
                      {offer.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10">
              <StoreBadges onSelectStore={() => setModalType('download-ios')} />
            </div>
          </div>
        </section>
          </>
        )}
      </main>

      {/* Privacy Banner (replaces classic cookie banner) */}
      <div
        role="note"
        aria-label="Engagement de confidentialité"
        className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-privacy)] px-5 py-4 text-center"
      >
        <p className="mx-auto max-w-[780px] text-[13px] font-light italic tracking-[0.015em] text-[#1F1D1A] dark:text-[#DDD8CE]">
          Symbiose n’utilise pas de cookies de tracking. Votre navigation est
          100% privée.
        </p>
      </div>

      {/* Minimalist Footer */}
      <footer className="relative z-10 border-t border-[var(--border-soft)] bg-[var(--bg-footer)] px-5 py-12 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1220px] flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex flex-col items-center gap-1 md:items-start">
            <span className="font-editorial text-[20px] tracking-[0.12em] text-[var(--text-primary)]">
              Symbiose{' '}
              <span className="text-[#C67B5C] dark:text-[#D58C6E]">·</span>{' '}
              <span className="italic text-[17px] text-[#C67B5C] dark:text-[#D58C6E]">
                L’Atelier Officiel
              </span>
            </span>
            <p className="text-[12px] font-light text-[var(--text-muted)]">
              © 2026 Symbiose. Tous droits réservés.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-normal text-[var(--text-secondary)]">
            <button
              type="button"
              onClick={() => {
                playTactileSound('wood');
                setModalType('mentions');
              }}
              className="cursor-pointer transition-colors hover:text-[var(--text-primary)] hover:underline underline-offset-4"
            >
              Mentions Légales
            </button>
            <a
              href="/confidentialite"
              onClick={(e) => {
                if (
                  e.metaKey ||
                  e.ctrlKey ||
                  e.shiftKey ||
                  e.altKey ||
                  e.button !== 0
                ) {
                  return;
                }
                e.preventDefault();
                playTactileSound('wood');
                openPrivacyPage();
              }}
              aria-current={isPrivacyRoute ? 'page' : undefined}
              className={`cursor-pointer transition-colors hover:text-[var(--text-primary)] hover:underline underline-offset-4 ${isPrivacyRoute ? 'font-medium text-[#4B5B4D] dark:text-[#8FA890]' : ''}`}
            >
              Confidentialité
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                if (
                  e.metaKey ||
                  e.ctrlKey ||
                  e.shiftKey ||
                  e.altKey ||
                  e.button !== 0
                ) {
                  return;
                }
                e.preventDefault();
                playTactileSound('wood');
                openContactPage();
              }}
              aria-current={isContactRoute ? 'page' : undefined}
              className={`cursor-pointer transition-colors hover:text-[var(--text-primary)] hover:underline underline-offset-4 ${isContactRoute ? 'font-medium text-[#C67B5C] dark:text-[#D58C6E]' : ''}`}
            >
              Contact
            </a>
          </div>

          <a
            href="mailto:hello@symbiose.style"
            onClick={() => playTactileSound('wood')}
            className="text-[13px] font-medium text-[#A45D41] transition-colors hover:text-[#1F1D1A] hover:underline underline-offset-4 dark:text-[#D58C6E] dark:hover:text-[#F3EFE7]"
          >
            hello@symbiose.style
          </a>
        </div>
      </footer>

      {/* Modal for Legal / Privacy / Contact / Store Badges */}
      <InfoModal modalType={modalType} onClose={() => setModalType(null)} />
    </div>
  );
}
