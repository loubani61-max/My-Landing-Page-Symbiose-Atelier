import React from 'react';
import { playTactileSound } from '../utils/sound';

interface StoreBadgesProps {
  onSelectStore: (store: 'ios' | 'android') => void;
}

export const StoreBadges: React.FC<StoreBadgesProps> = ({ onSelectStore }) => {
  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    el.style.setProperty('--hx', `${relX}px`);
    el.style.setProperty('--hy', `${relY}px`);

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      const normX = (relX / rect.width - 0.5) * 2;
      const normY = (relY / rect.height - 0.5) * 2;
      el.style.transform = `translate3d(${(normX * 4).toFixed(2)}px, ${(normY * 3).toFixed(2)}px, 0)`;
    }
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
      {/* Official-style App Store Badge (pure inline vector, zero external image) */}
      <button
        type="button"
        onClick={() => {
          playTactileSound('wood');
          onSelectStore('ios');
        }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        aria-label="Download on the App Store"
        className="btn-tactile flex h-[58px] min-w-[208px] items-center justify-start gap-3 rounded-[13px] border border-white/15 bg-gradient-to-b from-[#2A2825] via-[#171614] to-[#0D0C0B] px-5 text-left text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_0_#070706,0_14px_28px_-10px_rgba(31,29,26,0.45)] active:translate-y-[2px] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_1px_0_#070706,0_6px_14px_-6px_rgba(31,29,26,0.4)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C67B5C] dark:border-white/25 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_4px_0_#000000,0_14px_28px_-10px_rgba(0,0,0,0.8)]"
        style={
          {
            '--halo-color': 'rgba(198, 123, 92, 0.34)',
          } as React.CSSProperties
        }
      >
        <svg
          width="24"
          height="28"
          viewBox="0 0 24 28"
          fill="currentColor"
          aria-hidden="true"
          className="relative z-10 shrink-0"
        >
          <path d="M19.66 14.84c-.03-2.92 2.38-4.33 2.49-4.4-1.36-1.99-3.47-2.26-4.22-2.29-1.78-.18-3.5 1.06-4.41 1.06-.92 0-2.32-1.04-3.82-1.01-1.94.03-3.76 1.15-4.76 2.89-2.05 3.55-.52 8.79 1.45 11.67.97 1.41 2.13 2.98 3.64 2.92 1.47-.06 2.02-.94 3.79-.94 1.77 0 2.27.94 3.81.91 1.58-.03 2.57-1.42 3.53-2.84 1.12-1.63 1.58-3.22 1.6-3.3-.04-.02-3.04-1.17-3.07-4.67zM16.78 6.26c.8-.98 1.35-2.33 1.2-3.69-1.16.05-2.58.78-3.41 1.75-.74.86-1.39 2.24-1.22 3.56 1.29.1 2.62-.65 3.43-1.62z" />
        </svg>
        <div className="relative z-10 flex flex-col leading-none">
          <span className="text-[10px] font-normal tracking-[0.02em] text-white/85">
            Download on the
          </span>
          <span className="mt-1 text-[19px] font-semibold tracking-[-0.02em] text-white">
            App Store
          </span>
        </div>
      </button>

      {/* Official-style Google Play Badge (pure inline vector, zero external image) */}
      <button
        type="button"
        onClick={() => {
          playTactileSound('wood');
          onSelectStore('android');
        }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        aria-label="Get it on Google Play"
        className="btn-tactile flex h-[58px] min-w-[208px] items-center justify-start gap-3 rounded-[13px] border border-white/15 bg-gradient-to-b from-[#2A2825] via-[#171614] to-[#0D0C0B] px-5 text-left text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_0_#070706,0_14px_28px_-10px_rgba(31,29,26,0.45)] active:translate-y-[2px] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_1px_0_#070706,0_6px_14px_-6px_rgba(31,29,26,0.4)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C67B5C] dark:border-white/25 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_4px_0_#000000,0_14px_28px_-10px_rgba(0,0,0,0.8)]"
        style={
          {
            '--halo-color': 'rgba(110, 143, 169, 0.36)',
          } as React.CSSProperties
        }
      >
        <svg
          width="24"
          height="26"
          viewBox="0 0 24 26"
          fill="none"
          aria-hidden="true"
          className="relative z-10 shrink-0"
        >
          <path
            d="M1.2 1.1C.95 1.36.8 1.77.8 2.3v21.4c0 .53.15.94.4 1.2l.07.06 11.98-11.98v-.28L1.27 1.04 1.2 1.1z"
            fill="#4997D0"
          />
          <path
            d="M17.24 16.97l-3.99-3.99v-.28l3.99-3.99.09.05 4.73 2.69c1.35.77 1.35 2.02 0 2.79l-4.73 2.68-.09.05z"
            fill="#F4C244"
          />
          <path
            d="M17.33 16.92L13.25 12.84 1.2 24.9c.45.47 1.18.53 2.02.05l14.11-8.03z"
            fill="#DC524B"
          />
          <path
            d="M17.33 8.76L3.22.73C2.38.25 1.65.31 1.2.78l12.05 12.06 4.08-4.08z"
            fill="#4BA670"
          />
        </svg>
        <div className="relative z-10 flex flex-col leading-none">
          <span className="text-[10px] font-normal uppercase tracking-[0.06em] text-white/85">
            Get it on
          </span>
          <span className="mt-1 text-[19px] font-semibold tracking-[-0.02em] text-white">
            Google Play
          </span>
        </div>
      </button>
    </div>
  );
};
