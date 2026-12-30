import { useCallback, useEffect, useRef, useState } from 'react';

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * 6. Magnetic button hook: subtly pulls an element toward the cursor on hover.
 */
export function useMagnetic(strength = 0.28, maxOffset = 7) {
  const ref = useRef(null);

  const onMouseMove = useCallback(
    (e) => {
      if (prefersReducedMotion()) return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      const dx = Math.max(-maxOffset, Math.min(maxOffset, relX * strength));
      const dy = Math.max(-maxOffset, Math.min(maxOffset, relY * strength));
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    },
    [strength, maxOffset]
  );

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translate3d(0px, 0px, 0)';
  }, []);

  return {
    ref,
    onMouseMove,
    onMouseLeave,
    style: { transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)' },
  };
}

/**
 * 9. Hold-to-confirm hook: press and hold for `durationMs` to trigger `onConfirm`.
 */
export function useHoldToConfirm(onConfirm, durationMs = 800) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const rafRef = useRef(null);
  const startRef = useRef(0);
  const completedRef = useRef(false);

  const stop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHolding(false);
    setProgress(0);
  }, []);

  const start = useCallback(() => {
    if (holding) return;
    completedRef.current = false;
    setHolding(true);
    startRef.current = performance.now();

    const tick = (now) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      setProgress(pct);
      if (pct >= 100) {
        completedRef.current = true;
        stop();
        onConfirm?.();
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [durationMs, holding, onConfirm, stop]);

  useEffect(() => stop, [stop]);

  return {
    holding,
    progress,
    bind: {
      onPointerDown: start,
      onPointerUp: stop,
      onPointerLeave: stop,
      onPointerCancel: stop,
      onKeyDown: (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
          e.preventDefault();
          start();
        }
      },
      onKeyUp: (e) => {
        if (e.key === 'Enter' || e.key === ' ') stop();
      },
    },
  };
}
