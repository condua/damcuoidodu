import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { COUPLE_INFO, WEDDING_IMAGES } from '../data/weddingData';
import { SafeImage } from './SafeImage';

export function ThankYou() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <section
      id="thankyou"
      ref={ref}
      className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#1D1713] py-24 text-center text-[#FAF7F2]"
    >
      <motion.div style={{ scale: bgScale }} className="absolute inset-0">
        <SafeImage
          src={WEDDING_IMAGES.thankYou}
          alt="Minh Anh và Hoàng Nam trong điệu nhảy đầu tiên dưới ánh đèn"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A1410]/90 via-[#1A1410]/60 to-[#1A1410]/75"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(223,197,155,0.22),transparent_70%)] blur-2xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-2xl px-6"
      >
        <p className="text-xs font-medium tracking-[0.28em] text-[#DFC59B] uppercase">
          Thank You
        </p>

        <h2 className="font-display mt-4 text-3xl font-normal italic leading-snug text-[#FAF7F2] sm:text-5xl">
          Cảm ơn bạn đã là một phần trong ngày hạnh phúc nhất của chúng mình.
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="font-script mt-7 text-5xl text-[#F2D8AE] drop-shadow-[0_4px_20px_rgba(223,197,155,0.3)] sm:text-6xl"
        >
          {COUPLE_INFO.bride.shortName} &amp; {COUPLE_INFO.groom.shortName}
        </motion.p>

        <p className="mt-4 text-xs tracking-[0.22em] text-[#E5DAC9]/80 uppercase">
          {COUPLE_INFO.displayDate} · {COUPLE_INFO.hashtag}
        </p>
      </motion.div>
    </section>
  );
}
