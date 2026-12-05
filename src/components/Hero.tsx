import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CalendarPlus, ChevronDown } from 'lucide-react';
import { CEREMONY_VENUES, COUPLE_INFO, WEDDING_IMAGES } from '../data/weddingData';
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
    const brideVenue = CEREMONY_VENUES[0];
    downloadWeddingIcs({
      title: `Lễ Thành Hôn ${COUPLE_INFO.bride.fullName} & ${COUPLE_INFO.groom.fullName}`,
      description: `Lễ Vu Quy (19/12/2026 tại Tư gia Nhà Gái) & Lễ Tân Hôn (20/12/2026 tại Tư gia Nhà Trai).`,
      location: `${brideVenue.sideTitle}: ${brideVenue.address}`,
      startIso: COUPLE_INFO.brideWeddingDateIso,
      endIso: COUPLE_INFO.groomWeddingEndIso,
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
          alt="Ảnh cưới Võ Nguyễn Kim Thư và Đăng Đờ Dư dưới vòm hoa nhà kính"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#140F0B]/92 via-[#140F0B]/48 via-45% to-[#140F0B]/30"
        />
      </motion.div>

      {/* Subtle warm radial glow & twinkling glints behind couple names */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute bottom-20 left-1/2 h-[300px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(223,197,155,0.3),transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-44 z-10 mx-auto max-w-3xl"
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          style={{ '--sparkle-duration': '3.2s', '--sparkle-delay': '0.2s' } as React.CSSProperties}
          className="animate-star-twinkle absolute -top-10 left-[14%] h-4 w-4 text-[#F3DDA8] drop-shadow-[0_0_8px_rgba(238,205,148,0.85)]"
        >
          <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          style={{ '--sparkle-duration': '4.1s', '--sparkle-delay': '-1.2s' } as React.CSSProperties}
          className="animate-star-twinkle absolute -top-6 right-[16%] h-3.5 w-3.5 text-[#F6E4BE] drop-shadow-[0_0_8px_rgba(238,205,148,0.85)]"
        >
          <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z" />
        </svg>
      </div>

      {/* Editorial Foreground Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto max-w-5xl px-6 text-center text-[#FAF7F2]"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.45em', y: 12 }}
          animate={{ opacity: 1, letterSpacing: '0.32em', y: 0 }}
          transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-medium text-[#E5CCA3] uppercase sm:text-sm"
        >
          Save The Date
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.05, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="font-script mt-3 text-5xl leading-tight text-[#FAF7F2] drop-shadow-[0_4px_26px_rgba(223,197,155,0.45)] sm:whitespace-nowrap sm:text-6xl lg:text-[4.5rem]"
        >
          {COUPLE_INFO.bride.shortName}{' '}
          <span className="font-display text-3xl font-light text-[#DFC59B] sm:text-4xl lg:text-5xl">
            &amp;
          </span>{' '}
          {COUPLE_INFO.groom.shortName}
        </motion.h1>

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

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-sm tracking-[0.14em] text-[#F5EDE2] sm:text-base"
        >
          <span>Vu Quy: 19 . 12 . 2026</span>
          <span aria-hidden="true" className="text-[#DFC59B]">
            ·
          </span>
          <span>Tân Hôn: 20 . 12 . 2026</span>
          <span aria-hidden="true" className="text-[#DFC59B]">
            ·
          </span>
          <span>Tư Gia Hai Họ</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.78 }}
          className="mt-1.5 text-xs text-[#E5DAC9]/90 sm:text-sm"
        >
          {COUPLE_INFO.lunarDateRange}
        </motion.p>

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
