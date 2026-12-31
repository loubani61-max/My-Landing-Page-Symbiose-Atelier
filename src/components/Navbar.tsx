import React, { useState } from 'react';
import { Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { NAV_ITEMS, type SectionId } from '../data/symbioseContent';
import { playTactileSound } from '../utils/sound';
import { TactileButton } from './TactileButton';

interface NavbarProps {
  activeSection: SectionId;
  isPrivacyRoute: boolean;
  isContactRoute?: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onNavigate: (id: SectionId) => void;
  onOpenPrivacy: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isPrivacyRoute,
  isContactRoute = false,
  isDark,
  onToggleTheme,
  isMuted,
  onToggleMute,
  onNavigate,
  onOpenPrivacy,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const activeNav =
    NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];
  const highlightColor = isPrivacyRoute
    ? isDark
      ? '#8FA890'
      : '#4B5B4D'
    : isContactRoute
      ? isDark
        ? '#D58C6E'
        : '#C67B5C'
      : isDark
        ? activeNav.accentDark
        : activeNav.accentLight;

  const handleLinkClick = (id: SectionId) => {
    playTactileSound('wood');
    setMenuOpen(false);
    onNavigate(id);
  };

  const handlePrivacyClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    playTactileSound('wood');
    setMenuOpen(false);
    onOpenPrivacy();
  };

  const privacyAccent = isDark ? '#8FA890' : '#4B5B4D';

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 glass-nav"
      style={{
        borderBottomColor: isDark
          ? `${highlightColor}33`
          : `${highlightColor}2E`,
      }}
    >
      {/* Subtle section-colored hairline progress shimmer at bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] transition-colors duration-500"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${highlightColor}88 50%, transparent 100%)`,
        }}
      />

      <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-6 lg:h-[72px] lg:gap-6 lg:px-10">
        {/* Left: Compact section nav (desktop) / Menu button (mobile) */}
        <div className="flex items-center">
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-3 xl:flex 2xl:gap-5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                !isPrivacyRoute && !isContactRoute && activeSection === item.id;
              const itemColor = isDark ? item.accentDark : item.accentLight;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="relative cursor-pointer whitespace-nowrap shrink-0 py-1.5 text-[11.5px] font-medium tracking-[0.02em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C67B5C] 2xl:text-[12px] 2xl:tracking-[0.03em]"
                  style={{
                    color: isActive ? itemColor : 'var(--text-secondary)',
                  }}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-center rounded-full transition-transform duration-300"
                    style={{
                      backgroundColor: itemColor,
                      transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                    }}
                  />
                </button>
              );
            })}
            <a
              href="/confidentialite"
              onClick={handlePrivacyClick}
              aria-current={isPrivacyRoute ? 'page' : undefined}
              className="relative cursor-pointer whitespace-nowrap shrink-0 py-1.5 text-[11.5px] font-medium tracking-[0.02em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C67B5C] 2xl:text-[12px] 2xl:tracking-[0.03em]"
              style={{
                color: isPrivacyRoute ? privacyAccent : 'var(--text-secondary)',
              }}
            >
              Confidentialité
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-center rounded-full transition-transform duration-300"
                style={{
                  backgroundColor: privacyAccent,
                  transform: isPrivacyRoute ? 'scaleX(1)' : 'scaleX(0)',
                }}
              />
            </a>
          </nav>

          <button
            type="button"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            onClick={() => {
              playTactileSound('wood');
              setMenuOpen((prev) => !prev);
            }}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 text-[var(--text-primary)] transition-transform duration-150 active:translate-y-0.5 xl:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Center: Exact requested single-line title */}
        <a
          href="/"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
              return;
            }
            e.preventDefault();
            handleLinkClick('accueil');
          }}
          className="flex items-baseline justify-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C67B5C] sm:gap-2"
        >
          <span className="font-editorial text-[20px] font-medium tracking-[0.14em] text-[#1F1D1A] transition-colors duration-300 dark:text-[#F3EFE7] sm:text-[24px] lg:text-[26px]">
            Symbiose
          </span>
          <span
            aria-hidden="true"
            className="font-editorial text-[16px] font-light text-[#C67B5C] dark:text-[#D58C6E] sm:text-[18px]"
          >
            ·
          </span>
          <span className="font-editorial hidden text-[17px] italic font-normal tracking-[0.04em] text-[#C67B5C] dark:text-[#D58C6E] sm:inline sm:text-[19px] lg:text-[20px]">
            L’Atelier Officiel
          </span>
          <span className="font-editorial text-[13px] italic font-normal tracking-[0.03em] text-[#C67B5C] dark:text-[#D58C6E] sm:hidden">
            Atelier
          </span>
        </a>

        {/* Right: Sound toggle + ultra-modern Light/Dark toggle + discreet 3D CTA */}
        <div className="flex items-center justify-end gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={
              isMuted ? 'Activer les sons tactiles' : 'Couper les sons tactiles'
            }
            title={isMuted ? 'Activer le son' : 'Couper le son'}
            className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] active:translate-y-0.5 sm:flex"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
            title={isDark ? 'Mode clair' : 'Mode sombre'}
            onClick={() => {
              playTactileSound('stone');
              onToggleTheme();
            }}
            className="theme-toggle shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C67B5C]"
          >
            <span className="theme-toggle-thumb">
              {isDark ? (
                <Moon className="h-3 w-3" strokeWidth={2.2} />
              ) : (
                <Sun className="h-3 w-3" strokeWidth={2.2} />
              )}
            </span>
          </button>

          <div className="hidden md:block">
            <TactileButton
              variant="primary"
              size="sm"
              sound="wood"
              onClick={() => handleLinkClick('telecharger')}
            >
              Télécharger l’App
            </TactileButton>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 px-5 py-4 backdrop-blur-xl xl:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
            {NAV_ITEMS.map((item) => {
              const isActive =
                !isPrivacyRoute && !isContactRoute && activeSection === item.id;
              const itemColor = isDark ? item.accentDark : item.accentLight;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors"
                  style={{
                    color: isActive ? itemColor : 'var(--text-primary)',
                    backgroundColor: isActive
                      ? isDark
                        ? 'rgba(243,239,231,0.06)'
                        : 'rgba(31,29,26,0.05)'
                      : 'transparent',
                  }}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: isActive ? itemColor : 'transparent',
                    }}
                  />
                </button>
              );
            })}
            <a
              href="/confidentialite"
              onClick={handlePrivacyClick}
              aria-current={isPrivacyRoute ? 'page' : undefined}
              className="flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors"
              style={{
                color: isPrivacyRoute ? privacyAccent : 'var(--text-primary)',
                backgroundColor: isPrivacyRoute
                  ? isDark
                    ? 'rgba(243,239,231,0.06)'
                    : 'rgba(31,29,26,0.05)'
                  : 'transparent',
              }}
            >
              <span>Confidentialité</span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: isPrivacyRoute
                    ? privacyAccent
                    : 'transparent',
                }}
              />
            </a>
          </nav>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
            <button
              type="button"
              onClick={onToggleMute}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" />
                  <span>Son coupé</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Son actif</span>
                </>
              )}
            </button>
            <TactileButton
              variant="primary"
              size="sm"
              sound="wood"
              onClick={() => handleLinkClick('telecharger')}
            >
              Télécharger l’App
            </TactileButton>
          </div>
        </div>
      )}
    </header>
  );
};
