import { motion } from 'motion/react';

interface SectionHeadingProps {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}
    >
      <p
        className={`text-xs font-medium tracking-[0.22em] uppercase ${
          light ? 'text-[#DFC59B]' : 'text-[#8A6533]'
        }`}
      >
        {kicker}
      </p>
      <h2
        className={`font-display mt-3 text-3xl font-medium tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-[#FAF7F2]' : 'text-[#2A221B]'
        }`}
      >
        {title}
      </h2>

      <div
        className={`mt-4 flex items-center gap-3 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
        aria-hidden="true"
      >
        <span
          className={`h-px w-10 ${light ? 'bg-[#DFC59B]/40' : 'bg-[#C6A36E]/55'}`}
        />
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className={light ? 'text-[#DFC59B]' : 'text-[#B08850]'}
        >
          <path
            d="M8 1.5L9.6 6.4L14.5 8L9.6 9.6L8 14.5L6.4 9.6L1.5 8L6.4 6.4L8 1.5Z"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
        <span
          className={`h-px w-10 ${light ? 'bg-[#DFC59B]/40' : 'bg-[#C6A36E]/55'}`}
        />
      </div>

      {subtitle && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            light ? 'text-[#FAF7F2]/80' : 'text-[#6C5F53]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
