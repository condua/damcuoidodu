import { AnimatePresence, motion } from 'motion/react';
import { CalendarPlus } from 'lucide-react';
import { COUPLE_INFO, VENUE_INFO } from '../data/weddingData';
import { useCountdown } from '../hooks/useCountdown';
import { padTwo } from '../utils/countdown';
import { downloadWeddingIcs } from '../utils/calendar';

export function Countdown() {
  const remaining = useCountdown(COUPLE_INFO.weddingDateIso);

  const units = [
    { key: 'days', label: 'Ngày', value: String(remaining.days).padStart(2, '0') },
    { key: 'hours', label: 'Giờ', value: padTwo(remaining.hours) },
    { key: 'minutes', label: 'Phút', value: padTwo(remaining.minutes) },
    { key: 'seconds', label: 'Giây', value: padTwo(remaining.seconds) },
  ];

  const handleDownloadIcs = () => {
    downloadWeddingIcs({
      title: `Lễ Cưới ${COUPLE_INFO.bride.shortName} & ${COUPLE_INFO.groom.shortName}`,
      description: `Lễ thành hôn tại ${VENUE_INFO.name}, ${VENUE_INFO.address}.`,
      location: `${VENUE_INFO.name}, ${VENUE_INFO.address}`,
      startIso: COUPLE_INFO.weddingDateIso,
      endIso: COUPLE_INFO.weddingEndIso,
    });
  };

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-[#231B15] py-20 text-[#FAF7F2] sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,163,110,0.16),transparent_68%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-medium tracking-[0.26em] text-[#DFC59B] uppercase">
            Đếm Ngược Ngày Chung Đôi
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium text-[#FAF7F2] sm:text-4xl">
            {remaining.isPast
              ? 'Ngày Trọng Đại Đã Chính Thức Bắt Đầu'
              : 'Hẹn Gặp Bạn Trong Khoảnh Khắc Thiêng Liêng'}
          </h2>
          <p className="mt-2 text-sm text-[#E5DAC9]/80">
            {COUPLE_INFO.dayOfWeek}, {COUPLE_INFO.displayDate} · 11:30
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {units.map((unit, index) => (
            <motion.div
              key={unit.key}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-xl border border-[#DFC59B]/30 bg-[#2E241C]/85 px-4 py-6 transition-colors duration-200 hover:border-[#DFC59B]/65"
            >
              <div className="relative h-12 overflow-hidden sm:h-14">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={unit.value}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display block text-4xl font-semibold tabular-nums text-[#F4E1C1] sm:text-5xl"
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
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DFC59B]/55 bg-transparent px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#F5E6CC] uppercase transition-all duration-200 hover:border-[#DFC59B] hover:bg-[#DFC59B]/15 active:scale-[0.98]"
          >
            <CalendarPlus className="h-4 w-4 text-[#DFC59B]" />
            Thêm sự kiện vào lịch (.ics)
          </button>
        </motion.div>
      </div>
    </section>
  );
}
