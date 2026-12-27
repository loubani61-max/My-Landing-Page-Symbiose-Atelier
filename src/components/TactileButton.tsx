import React, { useRef } from 'react';
import { playTactileSound, type TactileSound } from '../utils/sound';

export type ButtonVariant = 'primary' | 'stone' | 'navy' | 'sage' | 'bronze';

interface TactileButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  sound?: TactileSound;
  haloColor?: string;
  magneticStrength?: number;
  size?: 'sm' | 'md' | 'lg';
}

const DEFAULT_HALO: Record<ButtonVariant, string> = {
  primary: 'rgba(255, 232, 220, 0.36)',
  stone: 'rgba(198, 123, 92, 0.24)',
  navy: 'rgba(160, 198, 228, 0.30)',
  sage: 'rgba(182, 212, 185, 0.30)',
  bronze: 'rgba(235, 200, 160, 0.32)',
};

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-[13px]',
  lg: 'px-6 py-3 text-sm',
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'btn-tactile-primary',
  stone: 'btn-tactile-stone',
  navy: 'btn-tactile-navy',
  sage: 'btn-tactile-sage',
  bronze: 'btn-tactile-bronze',
};

export const TactileButton: React.FC<TactileButtonProps> = ({
  variant = 'primary',
  sound = 'wood',
  haloColor,
  magneticStrength = 5,
  size = 'md',
  className = '',
  onClick,
  onMouseMove,
  onMouseLeave,
  children,
  style,
  type = 'button',
  ...props
}) => {
  const ref = useRef<HTMLButtonElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      const normX = (relX / rect.width - 0.5) * 2;
      const normY = (relY / rect.height - 0.5) * 2;

      el.style.setProperty('--hx', `${relX}px`);
      el.style.setProperty('--hy', `${relY}px`);

      const prefersReduced =
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced) {
        el.style.transform = `translate3d(${(normX * magneticStrength).toFixed(2)}px, ${(normY * (magneticStrength * 0.7)).toFixed(2)}px, 0)`;
      }
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (el) {
      el.style.transform = 'translate3d(0, 0, 0)';
    }
    onMouseLeave?.(e);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playTactileSound(sound);
    onClick?.(e);
  };

  return (
    <button
      ref={ref}
      type={type}
      className={`btn-tactile ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C67B5C] ${className}`}
      style={
        {
          '--halo-color': haloColor || DEFAULT_HALO[variant],
          ...style,
        } as React.CSSProperties
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </button>
  );
};
