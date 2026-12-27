import React, { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import type { AtelierCardData, CardTone } from '../data/symbioseContent';
import { playTactileSound } from '../utils/sound';
import { TactileButton, type ButtonVariant } from './TactileButton';

interface FlipCardProps {
  card: AtelierCardData;
  isDark: boolean;
  onActionNavigate?: () => void;
  onOpenPrivacy?: () => void;
}

const TONE_STYLES: Record<
  CardTone,
  {
    frontBgLight: string;
    frontBgDark: string;
    backBgLight: string;
    backBgDark: string;
    borderLight: string;
    borderDark: string;
    accentLight: string;
    accentDark: string;
    halo: string;
    buttonVariant: ButtonVariant;
  }
> = {
  terracotta: {
    frontBgLight: 'linear-gradient(155deg, #EDE3DA 0%, #E8E4DA 58%, #E4D4C8 100%)',
    frontBgDark: 'linear-gradient(155deg, #27201C 0%, #211D19 60%, #2A1F19 100%)',
    backBgLight: 'linear-gradient(155deg, #E5D4C6 0%, #E8E0D6 100%)',
    backBgDark: 'linear-gradient(155deg, #2D221C 0%, #201C18 100%)',
    borderLight: 'rgba(198, 123, 92, 0.28)',
    borderDark: 'rgba(213, 140, 110, 0.28)',
    accentLight: '#A45D41',
    accentDark: '#E2A184',
    halo: 'rgba(198, 123, 92, 0.28)',
    buttonVariant: 'primary',
  },
  navy: {
    frontBgLight: 'linear-gradient(155deg, #E4E7EA 0%, #E8E4DA 58%, #D9E0E6 100%)',
    frontBgDark: 'linear-gradient(155deg, #1B232B 0%, #1E2020 60%, #18232D 100%)',
    backBgLight: 'linear-gradient(155deg, #D5DFE7 0%, #E2E5E7 100%)',
    backBgDark: 'linear-gradient(155deg, #1C2732 0%, #1A1F24 100%)',
    borderLight: 'rgba(36, 56, 74, 0.26)',
    borderDark: 'rgba(127, 160, 186, 0.28)',
    accentLight: '#24384A',
    accentDark: '#9CB8CE',
    halo: 'rgba(36, 56, 74, 0.28)',
    buttonVariant: 'navy',
  },
  sage: {
    frontBgLight: 'linear-gradient(155deg, #E4E8E2 0%, #E8E4DA 58%, #DCE2D9 100%)',
    frontBgDark: 'linear-gradient(155deg, #1C231D 0%, #1F1F1B 60%, #1B241C 100%)',
    backBgLight: 'linear-gradient(155deg, #D8E0D5 0%, #E3E5DF 100%)',
    backBgDark: 'linear-gradient(155deg, #1E271F 0%, #1B1E1B 100%)',
    borderLight: 'rgba(75, 91, 77, 0.26)',
    borderDark: 'rgba(143, 168, 144, 0.28)',
    accentLight: '#3E4F40',
    accentDark: '#A3BDA4',
    halo: 'rgba(75, 91, 77, 0.26)',
    buttonVariant: 'sage',
  },
  bronze: {
    frontBgLight: 'linear-gradient(155deg, #ECE5D9 0%, #E8E4DA 58%, #E3D8C6 100%)',
    frontBgDark: 'linear-gradient(155deg, #262019 0%, #201D18 60%, #282016 100%)',
    backBgLight: 'linear-gradient(155deg, #E2D5C1 0%, #E9E2D6 100%)',
    backBgDark: 'linear-gradient(155deg, #2B2218 0%, #201C16 100%)',
    borderLight: 'rgba(138, 94, 59, 0.28)',
    borderDark: 'rgba(207, 160, 114, 0.28)',
    accentLight: '#734D2E',
    accentDark: '#D8AE82',
    halo: 'rgba(138, 94, 59, 0.28)',
    buttonVariant: 'bronze',
  },
};

export const FlipCard: React.FC<FlipCardProps> = ({
  card,
  isDark,
  onActionNavigate,
  onOpenPrivacy,
}) => {
  const [flipped, setFlipped] = useState(false);
  const tone = TONE_STYLES[card.tone];
  const accent = isDark ? tone.accentDark : tone.accentLight;
  const borderColor = isDark ? tone.borderDark : tone.borderLight;

  const toggleFlip = () => {
    playTactileSound('stone');
    setFlipped((prev) => !prev);
  };

  return (
    <article className="flip-stage h-full">
      <div
        className={`flip-inner grid h-full ${flipped ? 'is-flipped' : ''}`}
      >
        {/* Front Face */}
        <div
          aria-hidden={flipped}
          className={`flip-face flex h-full flex-col justify-between rounded-[26px] p-7 sm:p-9 ${flipped ? 'pointer-events-none' : ''}`}
          style={{
            background: isDark ? tone.frontBgDark : tone.frontBgLight,
            border: `1px solid ${borderColor}`,
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
              <div className="flex items-center gap-2.5 text-[12px] font-medium tracking-[0.06em]">
                <span className="tabular-nums" style={{ color: accent }}>
                  {card.index}
                </span>
                <span aria-hidden="true" className="text-[var(--text-muted)]">
                  ·
                </span>
                <span className="text-[var(--text-secondary)]">
                  {card.eyebrow}
                </span>
              </div>
              <button
                type="button"
                onClick={toggleFlip}
                aria-label={`Retourner la carte ${card.eyebrow}`}
                className="cursor-pointer whitespace-nowrap text-[11px] font-medium tracking-[0.04em] underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C67B5C]"
                style={{ color: accent }}
              >
                Détails
              </button>
            </div>

            <h3 className="font-editorial mt-7 text-[30px] leading-[1.14] font-medium tracking-[0.01em] text-[var(--text-primary)] sm:text-[34px]">
              {card.title}
            </h3>

            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.72] font-light text-[var(--text-secondary)]">
              {card.text}
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 pt-2">
            <TactileButton
              variant={tone.buttonVariant}
              sound="stone"
              haloColor={tone.halo}
              onClick={toggleFlip}
            >
              <span>{card.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </TactileButton>

            {card.swatches && (
              <div
                aria-label="Palette minérale Symbiose"
                className="flex items-center gap-1.5"
              >
                {card.swatches.map((swatch) => (
                  <span
                    key={swatch.label}
                    title={swatch.label}
                    className="h-4 w-4 rounded-full border border-black/15 shadow-inner dark:border-white/20"
                    style={{ backgroundColor: swatch.color }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Back Face */}
        <div
          aria-hidden={!flipped}
          className={`flip-face flip-face-back flex h-full flex-col justify-between rounded-[26px] p-7 sm:p-9 ${!flipped ? 'pointer-events-none' : ''}`}
          style={{
            background: isDark ? tone.backBgDark : tone.backBgLight,
            border: `1px solid ${borderColor}`,
            boxShadow: 'var(--shadow-card-hover)',
          }}
        >
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
              <div
                className="text-[12px] font-medium tracking-[0.06em]"
                style={{ color: accent }}
              >
                {card.index} · {card.eyebrow}
              </div>
              <button
                type="button"
                onClick={toggleFlip}
                aria-label="Revenir au recto"
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[12px] font-medium transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C67B5C]"
                style={{ color: accent }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retour</span>
              </button>
            </div>

            <h4 className="font-editorial mt-7 text-[26px] leading-[1.2] font-medium text-[var(--text-primary)] sm:text-[29px]">
              {card.backTitle}
            </h4>

            <ul className="mt-5 space-y-3.5">
              {card.backPoints.map((point, idx) => (
                <li
                  key={point}
                  className="flex items-baseline gap-3 text-[14px] leading-[1.65] font-normal text-[var(--text-primary)]"
                >
                  <span
                    className="tabular-nums text-[12px] font-medium shrink-0"
                    style={{ color: accent }}
                  >
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
            <span className="font-editorial text-[15px] italic text-[var(--text-secondary)]">
              {card.backFootNote}
            </span>

            {card.id === 'fondateurs' && onActionNavigate ? (
              <TactileButton
                variant={tone.buttonVariant}
                size="sm"
                sound="wood"
                onClick={onActionNavigate}
              >
                Accéder à l’App
              </TactileButton>
            ) : card.id === 'confidentialite' && onOpenPrivacy ? (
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
                  onOpenPrivacy();
                }}
                className="btn-tactile btn-tactile-sage px-3.5 py-2 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C67B5C]"
              >
                Lire la politique
              </a>
            ) : (
              <TactileButton
                variant="stone"
                size="sm"
                sound="stone"
                onClick={toggleFlip}
              >
                Refermer
              </TactileButton>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
