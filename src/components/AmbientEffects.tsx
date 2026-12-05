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
  kind: 'star' | 'dust' | 'bokeh';
}

const PETAL_COLORS = {
  rose: 'rgba(232, 188, 180, 0.74)',
  ivory: 'rgba(252, 245, 236, 0.8)',
  champagne: 'rgba(228, 200, 155, 0.7)',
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
    const count = isMobile ? 9 : 18;
    const hues: Array<PetalSpec['hue']> = ['rose', 'ivory', 'champagne'];
    return Array.from({ length: count }, (_, idx) => ({
      id: idx,
      leftPercent: ((idx * 13 + 5) % 94) + 3,
      size: 10 + (idx % 4) * 3,
      duration: 12.5 + (idx % 5) * 2.4,
      delay: -(idx * 1.65),
      sway: idx % 2 === 0 ? 34 + (idx % 3) * 14 : -(30 + (idx % 3) * 12),
      driftEnd: idx % 2 === 0 ? -24 : 28,
      opacity: 0.45 + (idx % 3) * 0.14,
      hue: hues[idx % hues.length],
    }));
  }, [isMobile]);

  const sparkles = useMemo<SparkleSpec[]>(() => {
    const count = isMobile ? 14 : 28;
    return Array.from({ length: count }, (_, idx) => ({
      id: idx,
      topPercent: (idx * 19 + 7) % 94,
      leftPercent: (idx * 29 + 4) % 94,
      size: 4 + (idx % 4) * 1.8,
      duration: 2.8 + (idx % 4) * 0.85,
      delay: -(idx * 0.55),
      kind: idx % 3 === 0 ? 'star' : idx % 5 === 0 ? 'bokeh' : 'dust',
    }));
  }, [isMobile]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[45] overflow-hidden ${
        tabHidden ? 'animations-paused' : ''
      }`}
    >
      {/* Layered Champagne & Blush Ambient Light Ribbons */}
      <div className="animate-ambient-drift absolute -top-32 -left-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(223,197,155,0.2),transparent_70%)]" />
      <div className="animate-ambient-drift absolute -right-24 bottom-[14%] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(222,178,162,0.16),transparent_70%)]" />
      <div
        style={{ '--bokeh-duration': '14s', '--bokeh-delay': '-3s' } as CSSProperties}
        className="animate-bokeh-float absolute top-[28%] left-[12%] h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(244,225,193,0.16),transparent_68%)]"
      />
      <div
        style={{ '--bokeh-duration': '16s', '--bokeh-delay': '-7s' } as CSSProperties}
        className="animate-bokeh-float absolute top-[58%] right-[10%] h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(232,198,150,0.14),transparent_68%)]"
      />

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

      {/* Twinkling Champagne Stars, Gold Dust & Soft Bokeh Dots */}
      {sparkles.map((sparkle) => {
        if (sparkle.kind === 'star') {
          return (
            <span
              key={sparkle.id}
              style={
                {
                  top: `${sparkle.topPercent}%`,
                  left: `${sparkle.leftPercent}%`,
                  width: `${sparkle.size * 2.5}px`,
                  height: `${sparkle.size * 2.5}px`,
                  '--sparkle-duration': `${sparkle.duration}s`,
                  '--sparkle-delay': `${sparkle.delay}s`,
                } as CSSProperties
              }
              className="animate-star-twinkle absolute block text-[#F3DDA8]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-full w-full drop-shadow-[0_0_8px_rgba(238,205,148,0.85)]"
              >
                <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z" />
              </svg>
            </span>
          );
        }

        if (sparkle.kind === 'bokeh') {
          return (
            <span
              key={sparkle.id}
              style={
                {
                  top: `${sparkle.topPercent}%`,
                  left: `${sparkle.leftPercent}%`,
                  width: `${sparkle.size * 3.2}px`,
                  height: `${sparkle.size * 3.2}px`,
                  '--bokeh-duration': `${sparkle.duration * 3}s`,
                  '--bokeh-delay': `${sparkle.delay}s`,
                } as CSSProperties
              }
              className="animate-bokeh-float absolute block rounded-full bg-[radial-gradient(circle,rgba(245,223,182,0.55),rgba(223,197,155,0.08)_70%,transparent)]"
            />
          );
        }

        return (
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
            className="animate-sparkle absolute block rounded-full bg-[#F5E0B8]/80 shadow-[0_0_10px_rgba(235,202,145,0.8)]"
          />
        );
      })}
    </div>
  );
}
