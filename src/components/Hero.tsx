import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CalendarPlus, ChevronDown } from 'lucide-react';
import { COUPLE_INFO, VENUE_INFO, WEDDING_IMAGES } from '../data/weddingData';
import { downloadWeddingIcs } from '../utils/calendar';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onExplore: () => void;
}

export function Hero({ onExplore }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const handleSaveCalendar = () => {
    downloadWeddingIcs({
      title: `Lễ Thành Hôn ${COUPLE_INFO.bride.shortName} & ${COUPLE_INFO.groom.shortName}`,
      description: `Trân trọng kính mời bạn tham dự lễ thành hôn của ${COUPLE_INFO.bride.fullName} & ${COUPLE_INFO.groom.fullName}.`,
      location: `${VENUE_INFO.name}, ${VENUE_INFO.address}`,
      startIso: COUPLE_INFO.weddingDateIso,
      endIso: COUPLE_INFO.weddingEndIso,
    });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-end justify-center overflow-hidden bg-[#1D1713] pb-14 pt-28 sm:pb-16"
    >
      {/* Parallax Wedding Photography Backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1.02 }}
        transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <SafeImage
          src={WEDDING_IMAGES.hero}
          alt="Ảnh cưới Minh Anh và Hoàng Nam dưới vòm hoa nhà kính"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        {/* Measured scrim ensuring crisp contrast while preserving upper couple portrait */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#140F0B]/92 via-[#140F0B]/48 via-45% to-[#140F0B]/30"
        />
      </motion.div>

      {/* Subtle warm radial glow behind couple names */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 left-1/2 h-[260px] w-[580px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(223,197,155,0.2),transparent_70%)] blur-2xl"
      />

      {/* Editorial Foreground Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto max-w-5xl px-6 text-center text-[#FAF7F2]"
      >
        {/* Slow SAVE THE DATE reveal */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.45em', y: 12 }}
          animate={{ opacity: 1, letterSpacing: '0.32em', y: 0 }}
          transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-medium text-[#E5CCA3] uppercase sm:text-sm"
        >
          Save The Date
        </motion.p>

        {/* Handwritten couple names with warm glow */}
        <motion.h1
          initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.05, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="font-script mt-3 text-5xl leading-tight text-[#FAF7F2] drop-shadow-[0_4px_24px_rgba(20,15,11,0.75)] sm:whitespace-nowrap sm:text-6xl lg:text-[4.75rem]"
        >
          {COUPLE_INFO.bride.shortName}{' '}
          <span className="font-display text-3xl font-light text-[#DFC59B] sm:text-4xl lg:text-5xl">
            &amp;
          </span>{' '}
          {COUPLE_INFO.groom.shortName}
        </motion.h1>

        {/* Animated SVG botanical underline flourish */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 280 24"
          fill="none"
          className="mx-auto mt-2 h-6 w-56 text-[#DFC59B] sm:w-72"
        >
          <motion.path
            d="M12 12C68 12 96 4 140 12C184 20 212 12 268 12"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.85 }}
            transition={{ duration: 1.2, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.svg>

        {/* Date & Venue metadata (unboxed clean typography) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-sm tracking-[0.16em] text-[#F5EDE2] sm:text-base"
        >
          <span>{COUPLE_INFO.dayOfWeek}</span>
          <span aria-hidden="true" className="text-[#DFC59B]">
            ·
          </span>
          <span className="font-editorial font-medium text-[#F6E2BE]">
            {COUPLE_INFO.displayDate}
          </span>
          <span aria-hidden="true" className="text-[#DFC59B]">
            ·
          </span>
          <span>{VENUE_INFO.name}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.78 }}
          className="mt-1.5 text-xs text-[#E5DAC9]/90 sm:text-sm"
        >
          {COUPLE_INFO.lunarDate}
        </motion.p>

        {/* Hero CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DFC59B] bg-[#DFC59B] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#231B15] uppercase shadow-[0_12px_30px_rgba(0,0,0,0.3)] transition-all duration-200 hover:bg-[#EAD4B0] active:scale-[0.98]"
          >
            Xem lời mời &amp; lịch trình
            <ChevronDown className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleSaveCalendar}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FAF7F2]/55 bg-[#1D1713]/45 px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#FAF7F2] uppercase backdrop-blur-sm transition-all duration-200 hover:border-[#DFC59B] hover:bg-[#1D1713]/75 active:scale-[0.98]"
          >
            <CalendarPlus className="h-4 w-4 text-[#DFC59B]" />
            Lưu vào lịch
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
