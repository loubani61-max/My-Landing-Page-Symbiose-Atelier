import React, { useEffect, useRef, useState } from 'react';
import { KEY_METRICS } from '../data/symbioseContent';

interface MetricsBandProps {
  isDark: boolean;
}

export const MetricsBand: React.FC<MetricsBandProps> = ({ isDark }) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [values, setValues] = useState<number[]>(() =>
    KEY_METRICS.map((m) => (m.target === 0 ? 0 : 0)),
  );

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setHasAnimated(true);
      setValues(KEY_METRICS.map((m) => m.target));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1150;
          const start = performance.now();

          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            // Smooth cubic ease-out
            const eased = 1 - Math.pow(1 - t, 3);
            setValues(
              KEY_METRICS.map((metric) => Math.round(metric.target * eased)),
            );
            if (t < 1) {
              window.requestAnimationFrame(tick);
            }
          };
          window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <div
      ref={sectionRef}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {KEY_METRICS.map((metric, index) => (
        <div
          key={metric.id}
          className="flex flex-col justify-between rounded-[22px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <div>
            <div className="font-editorial tabular-nums text-[44px] leading-none font-medium tracking-[-0.01em] text-[var(--text-primary)] sm:text-[50px]">
              {metric.prefix}
              {values[index]}
              <span className="text-[0.68em] text-[#C67B5C] dark:text-[#D58C6E]">
                {metric.suffix}
              </span>
            </div>
            <h3 className="mt-3 text-[14px] font-medium tracking-[0.02em] text-[var(--text-primary)]">
              {metric.label}
            </h3>
            <p className="mt-1 text-[12px] font-light leading-[1.55] text-[var(--text-muted)]">
              {metric.sublabel}
            </p>
          </div>

          <div className="mt-6">
            <div
              className="h-[5px] w-full overflow-hidden rounded-full"
              style={{
                backgroundColor: isDark
                  ? 'rgba(243, 239, 231, 0.10)'
                  : 'rgba(31, 29, 26, 0.09)',
              }}
              aria-hidden="true"
            >
              <div
                className="progress-sheen h-full rounded-full transition-transform duration-1000 ease-out"
                style={{
                  backgroundImage: metric.gradient,
                  transformOrigin: 'left center',
                  transform: hasAnimated
                    ? `scaleX(${metric.progressPercent / 100})`
                    : 'scaleX(0)',
                  transitionDelay: `${index * 90}ms`,
                }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
