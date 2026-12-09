import { useEffect, useRef, useState, RefObject } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return reduced;
}

interface UseInViewOnceOptions {
  threshold?: number;
  rootMargin?: string;
  durationMs?: number;
  delayMs?: number;
}

/**
 * IntersectionObserver-based one-shot reveal hook.
 * - Never listens to scroll continuously.
 * - Permanently stays visible after first intersection.
 * - Tracks active animation window so `will-change: transform, opacity` is removed after settling.
 */
export function useInViewOnce<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.12,
  rootMargin = '0px 0px -24px 0px',
  durationMs = 600,
  delayMs = 0,
}: UseInViewOnceOptions = {}) {
  const ref = useRef<T | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [isVisible, setIsVisible] = useState<boolean>(() => reducedMotion);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  useEffect(() => {
    if (reducedMotion) {
      setIsVisible(true);
      setIsAnimating(false);
      return;
    }

    const node = ref.current;
    if (!node || isVisible) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    let settleTimer: number | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsAnimating(true);
            setIsVisible(true);
            observer.disconnect();
            settleTimer = window.setTimeout(() => {
              setIsAnimating(false);
            }, durationMs + delayMs + 90);
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (settleTimer !== null) window.clearTimeout(settleTimer);
    };
  }, [reducedMotion, isVisible, threshold, rootMargin, durationMs, delayMs]);

  return { ref, isVisible, isAnimating, reducedMotion };
}

/**
 * Ease-out cubic count-up animation via requestAnimationFrame (~1.5s default).
 */
export function useCountUp(
  target: number,
  active: boolean,
  durationMs: number = 1500
): number {
  const reducedMotion = usePrefersReducedMotion();
  const [value, setValue] = useState<number>(() => (reducedMotion ? target : 0));

  useEffect(() => {
    if (!active) return;
    if (reducedMotion || durationMs <= 0) {
      setValue(target);
      return;
    }

    let rafId: number | null = null;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Ease-out cubic: crisp deceleration at the end
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [target, active, durationMs, reducedMotion]);

  return reducedMotion ? target : value;
}

/**
 * Tracks header scroll state using a single passive scroll listener + requestAnimationFrame.
 * Hides header on scroll down (>96px), reveals immediately on scroll up.
 */
export function useScrollHeaderState(lockVisible: boolean = false) {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isHidden, setIsHidden] = useState<boolean>(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let lastY = window.scrollY;
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const currentY = Math.max(0, window.scrollY);
      const deltaY = currentY - lastY;

      setIsScrolled(currentY > 16);

      if (lockVisible || reducedMotion || currentY <= 88) {
        setIsHidden(false);
      } else if (deltaY > 6) {
        setIsHidden(true);
      } else if (deltaY < -4) {
        setIsHidden(false);
      }

      lastY = currentY;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [lockVisible, reducedMotion]);

  return { isScrolled, isHidden };
}

/**
 * GPU-composited Hero Parallax (transform & opacity only).
 * - Hero image drifts slightly slower than scroll and gently scales 1.0 -> 1.08.
 * - Hero copy/buttons gently lift and fade out as user scrolls past the hero.
 * - Applies `will-change` ONLY while actively scrolling inside hero bounds.
 */
export function useHeroParallax(
  sectionRef: RefObject<HTMLElement | null>,
  imageRef: RefObject<HTMLImageElement | null>,
  contentRef: RefObject<HTMLDivElement | null>
) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const imgEl = imageRef.current;
    const contentEl = contentRef.current;

    if (reducedMotion) {
      if (imgEl) {
        imgEl.style.transform = '';
        imgEl.style.willChange = 'auto';
      }
      if (contentEl) {
        contentEl.style.transform = '';
        contentEl.style.opacity = '';
        contentEl.style.willChange = 'auto';
      }
      return;
    }

    let rafId: number | null = null;
    let idleTimer: number | null = null;

    const clearWillChange = () => {
      if (imageRef.current) imageRef.current.style.willChange = 'auto';
      if (contentRef.current) contentRef.current.style.willChange = 'auto';
    };

    const applyParallax = () => {
      rafId = null;
      const section = sectionRef.current;
      const img = imageRef.current;
      const content = contentRef.current;
      if (!section) return;

      const scrollY = Math.max(0, window.scrollY);
      const height = Math.max(section.offsetHeight, 360);

      if (scrollY > height + 120) {
        clearWillChange();
        return;
      }

      const progress = Math.min(1, scrollY / height);

      if (img) {
        img.style.willChange = 'transform';
        const translateY = progress * 28; // moves slightly slower than page content
        const scale = 1 + progress * 0.08; // 1.0 -> 1.08
        img.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }

      if (content) {
        content.style.willChange = 'transform, opacity';
        const liftY = -(progress * 26);
        const opacity = Math.max(0.18, 1 - progress * 0.85);
        content.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, 0)`;
        content.style.opacity = opacity.toFixed(3);
      }

      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(clearWillChange, 160);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(applyParallax);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      clearWillChange();
    };
  }, [sectionRef, imageRef, contentRef, reducedMotion]);
}
