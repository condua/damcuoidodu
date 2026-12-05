import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { COUPLE_INFO } from '../data/weddingData';

interface OpeningInvitationProps {
  onOpenComplete: () => void;
}

const ENVELOPE_SPARKLES = [
  { top: '16%', left: '14%', size: 14, duration: '3.1s', delay: '-0.4s' },
  { top: '22%', left: '84%', size: 12, duration: '3.8s', delay: '-1.3s' },
  { top: '44%', left: '8%', size: 10, duration: '2.9s', delay: '-0.9s' },
  { top: '48%', left: '90%', size: 15, duration: '3.5s', delay: '-2.1s' },
  { top: '78%', left: '18%', size: 12, duration: '4.0s', delay: '-1.6s' },
  { top: '80%', left: '82%', size: 11, duration: '3.3s', delay: '-0.7s' },
];

export function OpeningInvitation({ onOpenComplete }: OpeningInvitationProps) {
  const [phase, setPhase] = useState<'sealed' | 'breaking' | 'sliding' | 'zooming'>('sealed');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleOpen = () => {
    if (phase !== 'sealed') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onOpenComplete();
      return;
    }

    setPhase('breaking');
    timersRef.current.push(
      window.setTimeout(() => setPhase('sliding'), 480),
      window.setTimeout(() => setPhase('zooming'), 1250),
      window.setTimeout(() => onOpenComplete(), 1950)
    );
  };

  const isFlapOpen = phase === 'sliding' || phase === 'zooming';
  const isCardSliding = phase === 'sliding' || phase === 'zooming';
  const isZooming = phase === 'zooming';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{
        opacity: isZooming ? 0 : 1,
        scale: isZooming ? 1.1 : 1,
      }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#1D1713] px-4 py-8"
      role="dialog"
      aria-modal="true"
      aria-label="Mở thiệp cưới Võ Nguyễn Kim Thư và Đăng Đờ Dư"
    >
      {/* Warm champagne radial atmosphere + twinkling stars */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(223,184,124,0.28),rgba(29,23,19,0.96)_66%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {ENVELOPE_SPARKLES.map((s, idx) => (
          <span
            key={idx}
            style={
              {
                top: s.top,
                left: s.left,
                width: `${s.size}px`,
                height: `${s.size}px`,
                '--sparkle-duration': s.duration,
                '--sparkle-delay': s.delay,
              } as CSSProperties
            }
            className="animate-star-twinkle absolute block text-[#F3DDA8]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full drop-shadow-[0_0_10px_rgba(243,221,168,0.85)]">
              <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z" />
            </svg>
          </span>
        ))}
      </div>

      {/* Subtle corner floral SVG silhouettes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        fill="none"
        className="pointer-events-none absolute top-0 left-0 h-44 w-44 text-[#DFC59B]/20 sm:h-64 sm:w-64"
      >
        <path
          d="M12 190C36 128 74 84 148 52M30 140C46 105 85 88 118 92M65 92C58 64 72 34 98 24M104 68C124 44 156 38 184 44"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="148" cy="52" r="4" fill="currentColor" fillOpacity="0.4" />
        <circle cx="98" cy="24" r="3" fill="currentColor" fillOpacity="0.4" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0 h-44 w-44 rotate-180 text-[#DFC59B]/20 sm:h-64 sm:w-64"
      >
        <path
          d="M12 190C36 128 74 84 148 52M30 140C46 105 85 88 118 92M65 92C58 64 72 34 98 24M104 68C124 44 156 38 184 44"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Main 3D Envelope Stage */}
      <div className="perspective-1400 relative z-10 flex w-full max-w-[460px] flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: isZooming ? 0 : 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 text-center text-xs font-medium tracking-[0.28em] text-[#DFC59B] uppercase"
        >
          Thiệp Mời Thành Hôn · {COUPLE_INFO.displayDateRange}
        </motion.p>

        {/* Envelope Container */}
        <motion.div
          animate={{
            y: isCardSliding ? 24 : 0,
            scale: isZooming ? 1.06 : 1,
          }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="preserve-3d relative h-[300px] w-full max-w-[420px] sm:h-[320px]"
        >
          {/* Envelope Back Base */}
          <div className="absolute inset-0 rounded-xl border border-[#DFC59B]/50 bg-[#EAE0D0] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.65)]" />

          {/* Inner Sliding Invitation Card */}
          <motion.div
            initial={{ y: 0, opacity: 0.96 }}
            animate={{
              y: isCardSliding ? -128 : 4,
              scale: isCardSliding ? 1.03 : 0.96,
              opacity: 1,
            }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-4 top-3 bottom-4 z-10 flex flex-col items-center justify-center rounded-lg border border-[#D4B98C] bg-[#FCF9F3] p-6 text-center shadow-lg"
          >
            <div className="flex h-full w-full flex-col items-center justify-center border border-[#E6D6BC] px-4 py-5">
              <span className="text-[11px] font-medium tracking-[0.26em] text-[#8A6533] uppercase">
                Save The Date
              </span>
              <h1 className="font-script mt-2 text-4xl text-[#2A221B] sm:text-[2.6rem]">
                {COUPLE_INFO.bride.shortName} &amp; {COUPLE_INFO.groom.shortName}
              </h1>
              <p className="font-display mt-2 text-sm tracking-[0.18em] text-[#6C5F53]">
                {COUPLE_INFO.displayDateRange} · Tư Gia Hai Họ
              </p>
              <p className="mt-3 text-xs text-[#8A6533]">
                Trân trọng kính mời bạn đến chung vui
              </p>
            </div>
          </motion.div>

          {/* Envelope Front Pocket (Left, Right, Bottom V-fold) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-xl border border-[#DFC59B]/70"
          >
            {/* Left & right angled paper folds */}
            <div
              className="absolute inset-0 bg-[#F7F1E7]"
              style={{
                clipPath: 'polygon(0 0, 50% 52%, 0 100%)',
                boxShadow: 'inset -1px 0 0 rgba(176,136,80,0.2)',
              }}
            />
            <div
              className="absolute inset-0 bg-[#F3ECE0]"
              style={{
                clipPath: 'polygon(100% 0, 50% 52%, 100% 100%)',
              }}
            />
            {/* Bottom fold */}
            <div
              className="absolute inset-0 bg-[#FAF6EE]"
              style={{
                clipPath: 'polygon(0 100%, 50% 45%, 100% 100%)',
                filter: 'drop-shadow(0 -2px 6px rgba(42,34,27,0.08))',
              }}
            />
            {/* Champagne hairline frame on envelope front */}
            <div className="absolute inset-3 rounded-lg border border-[#C6A36E]/45" />

            {/* Subtle traveling light shimmer */}
            <div
              className="animate-envelope-shimmer absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />
          </div>

          {/* Envelope Front Typography (when sealed) */}
          <motion.div
            animate={{ opacity: isFlapOpen ? 0 : 1 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute inset-x-0 bottom-6 z-20 text-center"
          >
            <p className="font-script text-3xl text-[#2A221B] sm:text-[2.2rem]">
              {COUPLE_INFO.bride.shortName} &amp; {COUPLE_INFO.groom.shortName}
            </p>
            <p className="mt-1 text-[11px] tracking-[0.25em] text-[#8A6533] uppercase">
              {COUPLE_INFO.displayDateRange}
            </p>
          </motion.div>

          {/* 3D Top Envelope Flap */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={{
              rotateX: isFlapOpen ? -175 : 0,
              zIndex: isFlapOpen ? 5 : 30,
            }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top center' }}
            className="preserve-3d pointer-events-none absolute inset-x-0 top-0 h-[56%]"
          >
            <div
              className="backface-hidden absolute inset-0 rounded-t-xl border-t border-x border-[#DFC59B]/70 bg-[#FAF5EC]"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                filter: 'drop-shadow(0 6px 12px rgba(42,34,27,0.12))',
              }}
            >
              <div
                className="absolute inset-2 border-t border-[#C6A36E]/40"
                style={{ clipPath: 'polygon(2% 4%, 98% 4%, 50% 94%)' }}
              />
            </div>
          </motion.div>

          {/* Central Wax Seal */}
          <AnimatePresence>
            {phase === 'sealed' || phase === 'breaking' ? (
              <motion.button
                type="button"
                onClick={handleOpen}
                aria-label="Mở phong bì thiệp cưới"
                initial={{ scale: 1, opacity: 1 }}
                animate={
                  phase === 'breaking'
                    ? { scale: 1.28, opacity: 0, rotate: 18 }
                    : { scale: 1, opacity: 1 }
                }
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group absolute top-[48%] left-1/2 z-40 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#E3C89E]/75 bg-[radial-gradient(circle_at_35%_30%,#A83A3A,#7B2020_75%)] shadow-[0_10px_25px_rgba(42,20,16,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFC59B]"
              >
                <span className="pointer-events-none absolute inset-1.5 rounded-full border border-[#E3C89E]/45" />
                <span className="font-display text-sm font-semibold tracking-wider text-[#F7E8D0]">
                  {COUPLE_INFO.monogram}
                </span>
              </motion.button>
            ) : null}
          </AnimatePresence>
        </motion.div>

        {/* Primary Open Invitation CTA */}
        <motion.div
          animate={{ opacity: phase === 'sealed' ? 1 : 0, y: phase === 'sealed' ? 0 : 10 }}
          transition={{ duration: 0.3 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={handleOpen}
            disabled={phase !== 'sealed'}
            className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#DFC59B]/75 bg-[#2A221B]/85 px-8 py-3.5 text-xs font-medium tracking-[0.22em] text-[#FAF7F2] uppercase shadow-[0_12px_30px_rgba(0,0,0,0.4)] transition-all duration-200 hover:border-[#F0D9B5] hover:bg-[#3A2E25] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFC59B]"
          >
            <span className="relative z-10 whitespace-nowrap">OPEN INVITATION</span>
          </button>
          <span className="text-xs text-[#DFC59B]/75">
            Chạm vào con dấu sáp hoặc nút để mở thiệp
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}
