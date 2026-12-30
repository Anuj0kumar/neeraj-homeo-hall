import React, { useId, useState } from 'react';

/**
 * 10. Liquid heart icon: clicking toggles a rising animated liquid wave fill inside the heart.
 */
export function LiquidHeart({ initialFilled = false, className = 'h-4 w-4' }) {
  const [filled, setFilled] = useState(initialFilled);
  const clipId = useId();

  return (
    <button
      type="button"
      onClick={() => setFilled((prev) => !prev)}
      aria-pressed={filled}
      title={filled ? 'Appreciated' : 'Tap to appreciate'}
      className="group relative inline-flex items-center justify-center rounded-full p-1 transition-transform active:scale-90 hover:scale-110"
    >
      <svg viewBox="0 0 24 24" className={`${className} overflow-visible`} aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </clipPath>
        </defs>

        {/* Liquid wave fill clipped to heart silhouette */}
        <g clipPath={`url(#${clipId})`}>
          <g
            style={{
              transform: filled ? 'translateY(0px)' : 'translateY(22px)',
              transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <path
              d="M0 7 Q 6 4 12 7 T 24 7 T 36 7 T 48 7 V 28 H 0 Z"
              fill="#e11d48"
              className="animate-liquid-wave"
            />
          </g>
        </g>

        {/* Crisp heart outline */}
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="none"
          stroke={filled ? '#e11d48' : 'currentColor'}
          strokeWidth="1.9"
          strokeLinejoin="round"
          className="transition-colors duration-300"
        />
      </svg>
    </button>
  );
}
