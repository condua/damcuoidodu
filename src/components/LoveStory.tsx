import { useRef } from 'react';
import { motion, useScroll } from 'motion/react';
import { LOVE_STORY } from '../data/weddingData';
import { SectionHeading } from './SectionHeading';
import { SafeImage } from './SafeImage';

export function LoveStory() {
  const storyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start 75%', 'end 80%'],
  });

  return (
    <section id="story" className="bg-[#FAF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Hành Trình Yêu Thương"
          title="Câu Chuyện Của Chúng Mình"
          subtitle="Từ buổi chiều trú mưa bên hiên phòng tranh đến lời thề nguyện trăm năm."
        />

        <div ref={storyRef} className="relative mt-16 space-y-16 sm:space-y-24">
          {/* Connecting desktop progress spine */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-1/2 hidden w-px -translate-x-1/2 bg-[#E5DAC9] lg:block"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: scrollYProgress, transformOrigin: 'top' }}
            className="absolute top-6 bottom-6 left-1/2 hidden w-px -translate-x-1/2 bg-[#B08850] lg:block"
          />

          {LOVE_STORY.map((chapter, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={chapter.id}
                className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16"
              >
                {/* Photo with Clip Reveal */}
                <motion.div
                  initial={{ clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.4 }}
                  whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                  className={`overflow-hidden rounded-xl border border-[#E5DAC9] bg-[#EAE0D0] ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SafeImage
                      src={chapter.image}
                      alt={chapter.title}
                      className={`h-full w-full object-cover ${
                        chapter.imageFocus || 'object-center'
                      } transition-transform duration-700 hover:scale-[1.03]`}
                    />
                  </div>
                </motion.div>

                {/* Story Text with Fade Up */}
                <motion.div
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className={`${reversed ? 'lg:order-1 lg:text-right' : 'lg:order-2 lg:text-left'}`}
                >
                  <div
                    className={`flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#8A6533] uppercase ${
                      reversed ? 'lg:justify-end' : 'justify-start'
                    }`}
                  >
                    <span>{chapter.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{chapter.location}</span>
                  </div>
                  <h3 className="font-display mt-3 text-3xl font-semibold text-[#2A221B]">
                    {chapter.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#6C5F53] sm:text-base">
                    {chapter.description}
                  </p>
                </motion.div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
