import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';

interface PetalSpec {
  id: number;
  leftPercent: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  driftEnd: number;
  opacity: number;
  hue: 'rose' | 'ivory' | 'champagne';
}

interface SparkleSpec {
  id: number;
  topPercent: number;
  leftPercent: number;
  size: number;
  duration: number;
  delay: number;
}

const PETAL_COLORS = {
  rose: 'rgba(229, 186, 178, 0.72)',
  ivory: 'rgba(250, 242, 232, 0.78)',
  champagne: 'rgba(223, 197, 155, 0.65)',
};

export function AmbientEffects() {
  const [isMobile, setIsMobile] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });

    const onVisChange = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisChange);

    return () => {
      window.removeEventListener('resize', checkViewport);
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, []);

  const petals = useMemo<PetalSpec[]>(() => {
    const count = isMobile ? 7 : 14;
    const hues: Array<PetalSpec['hue']> = ['rose', 'ivory', 'champagne'];
    return Array.from({ length: count }, (_, idx) => ({
      id: idx,
      leftPercent: ((idx * 17 + 7) % 94) + 3,
      size: 10 + (idx % 4) * 3,
      duration: 13 + (idx % 5) * 2.6,
      delay: -(idx * 1.9),
      sway: idx % 2 === 0 ? 36 + (idx % 3) * 14 : -(32 + (idx % 3) * 12),
      driftEnd: idx % 2 === 0 ? -24 : 28,
      opacity: 0.45 + (idx % 3) * 0.14,
      hue: hues[idx % hues.length],
    }));
  }, [isMobile]);

  const sparkles = useMemo<SparkleSpec[]>(() => {
    const count = isMobile ? 8 : 16;
    return Array.from({ length: count }, (_, idx) => ({
      id: idx,
      topPercent: (idx * 23 + 9) % 92,
      leftPercent: (idx * 31 + 5) % 94,
      size: 4 + (idx % 3) * 2,
      duration: 3.4 + (idx % 4) * 0.9,
      delay: -(idx * 0.7),
    }));
  }, [isMobile]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-20 overflow-hidden ${
        tabHidden ? 'animations-paused' : ''
      }`}
    >
      {/* Slow layered champagne ambient light ribbons */}
      <div className="animate-ambient-drift absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(223,197,155,0.16),transparent_70%)]" />
      <div className="animate-ambient-drift absolute -right-24 bottom-[15%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(218,176,158,0.14),transparent_70%)]" />

      {/* Falling Petals */}
      {petals.map((petal) => {
        const style = {
          left: `${petal.leftPercent}%`,
          top: '-8vh',
          width: `${petal.size}px`,
          height: `${Math.round(petal.size * 1.25)}px`,
          '--petal-duration': `${petal.duration}s`,
          '--petal-delay': `${petal.delay}s`,
          '--petal-sway': `${petal.sway}px`,
          '--petal-drift-end': `${petal.driftEnd}px`,
          '--petal-opacity': String(petal.opacity),
        } as CSSProperties;

        return (
          <span
            key={petal.id}
            style={style}
            className="animate-petal absolute block"
          >
            <svg viewBox="0 0 20 26" fill="none" className="h-full w-full">
              <path
                d="M10 1C15.5 5.5 19 11.5 17.5 18C16.2 23.2 12 25 10 25C8 25 3.8 23.2 2.5 18C1 11.5 4.5 5.5 10 1Z"
                fill={PETAL_COLORS[petal.hue]}
              />
            </svg>
          </span>
        );
      })}

      {/* Soft Champagne Sparkles */}
      {sparkles.map((sparkle) => (
        <span
          key={sparkle.id}
          style={
            {
              top: `${sparkle.topPercent}%`,
              left: `${sparkle.leftPercent}%`,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
              '--sparkle-duration': `${sparkle.duration}s`,
              '--sparkle-delay': `${sparkle.delay}s`,
            } as CSSProperties
          }
          className="animate-sparkle absolute block rounded-full bg-[#DFC59B]/70 shadow-[0_0_8px_rgba(223,197,155,0.65)]"
        />
      ))}
    </div>
  );
}
