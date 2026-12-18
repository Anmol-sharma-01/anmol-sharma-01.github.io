'use client';

import { useReducedEffects } from '@/components/motion-preferences';

// Tilt only the print, keeping its orbit still and the page free of render loops.
export default function Fingerprint() {
  const still = useReducedEffects();
  return (
    <div className="orbital" aria-hidden="true">
      <div
        className="sphere"
        onPointerEnter={(e) => e.currentTarget.classList.add('scanned')}
        onPointerMove={(e) => {
          if (still || e.pointerType !== 'mouse') return;
          const p = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            '--ry',
            ((e.clientX - p.left) / p.width - 0.5) * 22 + 'deg',
          );
          e.currentTarget.style.setProperty(
            '--rx',
            (0.5 - (e.clientY - p.top) / p.height) * 18 + 'deg',
          );
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.removeProperty('--rx');
          e.currentTarget.style.removeProperty('--ry');
        }}
      >
        <div className="tracks">
          <i />
          <i />
          <i />
          <i />
        </div>
        <picture className="scene biometric">
          <source media="(max-width: 760px)" srcSet="/images/print-640.webp" />
          <img
            className="relief"
            alt=""
            width="1020"
            height="870"
            src="/images/print-1020.webp"
            fetchPriority="high"
            draggable="false"
          />
        </picture>
        <div className="sweep" />
      </div>
    </div>
  );
}
