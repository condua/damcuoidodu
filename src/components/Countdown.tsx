import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarPlus, Heart } from 'lucide-react';
import { CEREMONY_VENUES, COUPLE_INFO } from '../data/weddingData';
import { useCountdown } from '../hooks/useCountdown';
import { padTwo } from '../utils/countdown';
import { downloadWeddingIcs } from '../utils/calendar';
import { buildMonthGrid } from '../utils/calendarGrid';

const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

export function Countdown() {
  const [selectedSide, setSelectedSide] = useState<'bride' | 'groom'>('bride');

  const activeVenue =
    selectedSide === 'bride' ? CEREMONY_VENUES[0] : CEREMONY_VENUES[1];

  const remaining = useCountdown(activeVenue.isoStart);

  const monthCells = useMemo(() => buildMonthGrid(2026, 12), []);

  const units = [
    { key: 'days', label: 'Ngày', value: String(remaining.days).padStart(2, '0') },
    { key: 'hours', label: 'Giờ', value: padTwo(remaining.hours) },
    { key: 'minutes', label: 'Phút', value: padTwo(remaining.minutes) },
    { key: 'seconds', label: 'Giây', value: padTwo(remaining.seconds) },
  ];

  const handleDownloadIcs = () => {
    downloadWeddingIcs({
      title: `${activeVenue.ceremonyTitle} · ${COUPLE_INFO.bride.shortName} & ${COUPLE_INFO.groom.shortName}`,
      description: `Trân trọng kính mời bạn tham dự ${activeVenue.ceremonyTitle} tại ${activeVenue.address}.`,
      location: `${activeVenue.sideTitle} — ${activeVenue.address}`,
      startIso: activeVenue.isoStart,
      endIso: activeVenue.isoEnd,
    });
  };

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-[#231B15] py-20 text-[#FAF7F2] sm:py-28"
    >
      {/* Layered champagne glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(223,197,155,0.16),transparent_60%),radial-gradient(circle_at_75%_65%,rgba(200,75,85,0.12),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-medium tracking-[0.26em] text-[#DFC59B] uppercase">
            Đếm Ngược Ngày Chung Đôi
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium text-[#FAF7F2] sm:text-4xl lg:text-[2.75rem]">
            {remaining.isPast
              ? 'Ngày Trọng Đại Đã Chính Thức Bắt Đầu'
              : 'Lịch Hôn Lễ & Thời Khắc Hạnh Phúc'}
          </h2>
          <p className="mt-2 text-sm text-[#E5DAC9]/80">
            19/12/2026 (Nhà Gái) · 20/12/2026 (Nhà Trai)
          </p>

          {/* Segmented Switch between Bride & Groom Wedding Dates */}
          <div className="mt-6 inline-flex rounded-full border border-[#DFC59B]/35 bg-[#19130E]/75 p-1">
            <button
              type="button"
              onClick={() => setSelectedSide('bride')}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-all ${
                selectedSide === 'bride'
                  ? 'bg-[#DFC59B] text-[#231B15] shadow-sm'
                  : 'text-[#E5DAC9]/80 hover:text-[#FAF7F2]'
              }`}
            >
              Nhà Gái · 19/12/2026
            </button>
            <button
              type="button"
              onClick={() => setSelectedSide('groom')}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-all ${
                selectedSide === 'groom'
                  ? 'bg-[#DFC59B] text-[#231B15] shadow-sm'
                  : 'text-[#E5DAC9]/80 hover:text-[#FAF7F2]'
              }`}
            >
              Nhà Trai · 20/12/2026
            </button>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Luxury Desk Calendar Book (December 2026) with Red Hearts */}
          <motion.div
            initial={{ opacity: 0, x: -24, rotate: -1 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-md lg:col-span-5"
          >
            <div className="relative pt-4">
              {/* Calendar Spiral / Binding Rings */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-10 left-10 z-20 flex justify-between"
              >
                {Array.from({ length: 7 }).map((_, ringIdx) => (
                  <div
                    key={ringIdx}
                    className="flex flex-col items-center"
                  >
                    <span className="h-6 w-2.5 rounded-full border-2 border-[#DFC59B] bg-gradient-to-b from-[#F5E4C3] via-[#B08850] to-[#6E4F24] shadow-md" />
                    <span className="-mt-1 h-2 w-2 rounded-full bg-[#19130E]" />
                  </div>
                ))}
              </div>

              {/* Calendar Page Body (with stacked paper depth beneath) */}
              <div className="relative overflow-hidden rounded-2xl border border-[#DFC59B]/70 bg-[#FAF6EE] p-6 pt-8 text-[#2A221B] shadow-[0_28px_60px_-15px_rgba(0,0,0,0.65),0_0_40px_-10px_rgba(223,197,155,0.28)]">
                {/* Subtle specular sheen over desk calendar */}
                <div
                  aria-hidden="true"
                  className="animate-card-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                />
                {/* Stacked paper corner layers */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1.5 -bottom-1.5 left-1.5 -z-10 h-full rounded-2xl border border-[#DFC59B]/35 bg-[#EAE0D0]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -bottom-3 left-3 -z-20 h-full rounded-2xl border border-[#DFC59B]/20 bg-[#D8CAB3]"
                />

                {/* Calendar Header */}
                <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#E5DAC9] pb-4">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.22em] text-[#8A6533] uppercase">
                      Save The Dates
                    </p>
                    <h3 className="font-display mt-0.5 whitespace-nowrap text-2xl font-semibold text-[#2A221B] sm:text-3xl">
                      Tháng 12 · 2026
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="font-script whitespace-nowrap text-xl text-[#B08850] sm:text-2xl">
                      Kim Thư &amp; Đờ Dư
                    </p>
                  </div>
                </div>

                {/* Weekday Row */}
                <div className="mt-4 grid grid-cols-7 gap-1 text-center">
                  {WEEKDAYS.map((wd, idx) => (
                    <span
                      key={wd}
                      className={`py-1 text-[11px] font-semibold tracking-wider ${
                        idx >= 5 ? 'text-[#A2333E]' : 'text-[#8A6533]'
                      }`}
                    >
                      {wd}
                    </span>
                  ))}
                </div>

                {/* Days Grid */}
                <div className="mt-2 grid grid-cols-7 gap-1.5 text-center" data-testid="wedding-calendar-grid">
                  {monthCells.map((cell, idx) => {
                    if (!cell.day) {
                      return <span key={`empty-${idx}`} className="h-10" />;
                    }

                    const isBrideDay = cell.day === 19;
                    const isGroomDay = cell.day === 20;
                    const isWeddingDay = isBrideDay || isGroomDay;
                    const isFocusedDay =
                      (selectedSide === 'bride' && isBrideDay) ||
                      (selectedSide === 'groom' && isGroomDay);

                    if (isWeddingDay) {
                      return (
                        <motion.button
                          key={cell.isoDate}
                          type="button"
                          onClick={() =>
                            setSelectedSide(isBrideDay ? 'bride' : 'groom')
                          }
                          aria-label={
                            isBrideDay
                              ? 'Ngày 19 tháng 12 năm 2026 - Lễ Vu Quy Nhà Gái'
                              : 'Ngày 20 tháng 12 năm 2026 - Lễ Tân Hôn Nhà Trai'
                          }
                          whileHover={{ scale: 1.12 }}
                          whileTap={{ scale: 0.94 }}
                          className={`group relative flex h-10 cursor-pointer items-center justify-center rounded-full transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A37] ${
                            isFocusedDay
                              ? 'ring-2 ring-[#C92A37]/45 ring-offset-2 ring-offset-[#FAF6EE]'
                              : ''
                          }`}
                        >
                          {/* Gentle pulsing heart aura */}
                          <motion.span
                            aria-hidden="true"
                            animate={{ scale: [1, 1.24, 1], opacity: [0.45, 0.12, 0.45] }}
                            transition={{
                              duration: 2.2,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            className="absolute inset-0 rounded-full bg-[#D62839]/25"
                          />
                          <Heart
                            aria-hidden="true"
                            className="relative h-9 w-9 fill-[#D62839] text-[#B01E2D] drop-shadow-[0_4px_10px_rgba(214,40,57,0.38)]"
                          />
                          <span className="absolute text-xs font-bold tabular-nums text-white">
                            {cell.day}
                          </span>
                        </motion.button>
                      );
                    }

                    return (
                      <span
                        key={cell.isoDate}
                        className={`flex h-10 items-center justify-center rounded-full text-xs font-medium tabular-nums ${
                          cell.isWeekend ? 'text-[#8A6533]' : 'text-[#4A3E33]'
                        }`}
                      >
                        {cell.day}
                      </span>
                    );
                  })}
                </div>

                {/* Legend beneath calendar */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#E5DAC9] pt-4 text-xs text-[#5E5146]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#2A221B]">
                    <Heart className="h-3.5 w-3.5 fill-[#D62839] text-[#D62839]" />
                    19/12: Vu Quy (Nhà Gái)
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#2A221B]">
                    <Heart className="h-3.5 w-3.5 fill-[#D62839] text-[#D62839]" />
                    20/12: Tân Hôn (Nhà Trai)
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Live Countdown Tiles + Active Ceremony Details + Save ICS */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <motion.div
              key={activeVenue.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mb-6"
            >
              <p className="text-xs font-medium tracking-[0.2em] text-[#DFC59B] uppercase">
                {activeVenue.ceremonyTitle}
              </p>
              <h3 className="font-display mt-1.5 text-2xl font-medium text-[#FAF7F2] sm:text-3xl">
                {activeVenue.dateLabel} · {activeVenue.lunarDate}
              </h3>
              <p className="mt-1.5 text-sm text-[#E5DAC9]/80">
                {activeVenue.address}
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {units.map((unit, index) => (
                <motion.div
                  key={unit.key}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-xl border border-[#DFC59B]/40 bg-[#2E241C]/90 px-4 py-6 text-center shadow-[0_10px_30px_-15px_rgba(223,197,155,0.25)] transition-colors duration-200 hover:border-[#DFC59B]/80"
                >
                  <div
                    aria-hidden="true"
                    style={{ '--sheen-delay': `${index * 1.1}s` } as React.CSSProperties}
                    className="animate-card-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F5DFB8]/20 to-transparent"
                  />
                  <div className="relative flex h-12 items-center justify-center overflow-hidden sm:h-14">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={`${selectedSide}-${unit.value}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="font-display block text-4xl font-semibold tabular-nums text-[#F4E1C1] drop-shadow-[0_0_14px_rgba(244,225,193,0.3)] sm:text-5xl"
                      >
                        {unit.value}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <p className="mt-2 text-xs font-medium tracking-[0.2em] text-[#DFC59B]/80 uppercase">
                    {unit.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DFC59B]/65 bg-[#DFC59B]/10 px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#F5E6CC] uppercase transition-all duration-200 hover:border-[#DFC59B] hover:bg-[#DFC59B] hover:text-[#231B15] active:scale-[0.98]"
              >
                <CalendarPlus className="h-4 w-4" />
                Lưu {activeVenue.ceremonyTitle} (.ics)
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
