import React, { useEffect, useRef } from 'react';
import {
  useInViewOnce,
  useCountUp,
  usePrefersReducedMotion,
} from '../hooks/useScrollMotion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // ms, e.g., 80-100ms stagger
  duration?: number; // ms, 500-700ms default
  yOffset?: number; // px, 24-32px default
  as?: 'div' | 'section' | 'article';
  ariaLabelledby?: string;
}

/**
 * GPU-composited reveal container (only transform & opacity).
 * Driven by IntersectionObserver, fires once, releases will-change after completion.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 600,
  yOffset = 28,
  as = 'div',
  ariaLabelledby,
}) => {
  const { ref, isVisible, isAnimating, reducedMotion } = useInViewOnce<HTMLDivElement>({
    durationMs: duration,
    delayMs: delay,
  });

  const style: React.CSSProperties = reducedMotion
    ? {}
    : {
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${yOffset}px, 0)`,
        transitionProperty: 'transform, opacity',
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: isVisible ? `${delay}ms` : '0ms',
        willChange: isAnimating ? 'transform, opacity' : 'auto',
      };

  const Tag = as;

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      style={style}
      aria-labelledby={ariaLabelledby}
    >
      {children}
    </Tag>
  );
};

interface CountUpNumberProps {
  target: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  formatLocale?: string;
  className?: string;
}

/**
 * Counts up from 0 to target over ~1.5s (ease-out) on first viewport entry.
 */
export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  target,
  duration = 1500,
  prefix = '',
  suffix = '',
  formatLocale = 'tr-TR',
  className = '',
}) => {
  const { ref, isVisible } = useInViewOnce<HTMLSpanElement>({
    threshold: 0.2,
    rootMargin: '0px 0px -10px 0px',
    durationMs: duration,
  });

  const currentValue = useCountUp(target, isVisible, duration);

  const formatted = formatLocale
    ? currentValue.toLocaleString(formatLocale)
    : String(currentValue);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

/**
 * Thin top amber reading progress bar using scaleX only (zero React re-renders during scroll).
 */
export const ScrollProgressBar: React.FC = () => {
  const barRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId: number | null = null;
    let idleTimer: number | null = null;

    const updateBar = () => {
      rafId = null;
      const bar = barRef.current;
      if (!bar) return;

      const docEl = document.documentElement;
      const scrollable = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));

      if (!reducedMotion) {
        bar.style.willChange = 'transform';
      }
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;

      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (barRef.current) barRef.current.style.willChange = 'auto';
      }, 150);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateBar);
      }
    };

    updateBar();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};
