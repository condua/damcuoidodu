import { useState } from 'react';
import { motion } from 'motion/react';
import { Expand } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import Lightbox from 'yet-another-react-lightbox';
import { GALLERY_PHOTOS } from '../data/weddingData';
import { SectionHeading } from './SectionHeading';
import { SafeImage } from './SafeImage';

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);

  const slides = GALLERY_PHOTOS.map((photo) => ({
    src: photo.src,
    title: photo.title,
    description: photo.caption,
  }));

  return (
    <section id="gallery" className="bg-[#F3EDE3] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Kỷ Niệm Đóng Khung"
          title="Album Ảnh Cưới"
          subtitle="Chạm vào từng bức ảnh để xem trọn vẹn khung hình toàn màn hình và câu chuyện phía sau."
        />

        {/* Featured Swiper Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 overflow-hidden rounded-xl border border-[#E5DAC9] bg-[#FAF7F2] p-3 sm:p-4"
        >
          <Swiper
            modules={[Autoplay, EffectFade, Pagination]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            autoplay={{ delay: 4500, disableOnInteraction: true }}
            pagination={{ clickable: true }}
            loop
            className="wedding-swiper aspect-[16/10] w-full overflow-hidden rounded-lg sm:aspect-[16/8]"
          >
            {GALLERY_PHOTOS.map((photo, index) => (
              <SwiperSlide key={`slide-${photo.id}`}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Xem toàn màn hình ảnh ${photo.title}`}
                  className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#B08850]"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.title}
                    className={`h-full w-full object-cover ${
                      photo.objectPosition === 'top' ? 'object-top' : 'object-center'
                    } transition-transform duration-700 group-hover:scale-[1.03]`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1D1713]/75 via-[#1D1713]/15 to-transparent"
                  />
                  <div className="absolute right-6 bottom-8 left-6 flex items-end justify-between gap-4 text-[#FAF7F2]">
                    <div>
                      <p className="font-display text-2xl font-medium sm:text-3xl">
                        {photo.title}
                      </p>
                      <p className="mt-1 text-xs text-[#FAF7F2]/85 sm:text-sm">
                        {photo.caption}
                      </p>
                    </div>
                    <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FAF7F2]/40 bg-[#1D1713]/40 backdrop-blur-sm sm:inline-flex">
                      <Expand className="h-4 w-4 text-[#FAF7F2]" />
                    </span>
                  </div>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Staggered Masonry / Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Mở ảnh ${photo.title}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl border border-[#E5DAC9] bg-[#EAE0D0] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6533]"
            >
              <SafeImage
                src={photo.src}
                alt={photo.title}
                className={`h-full w-full object-cover ${
                  photo.objectPosition === 'top' ? 'object-top' : 'object-center'
                } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1D1713]/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-[#FAF7F2] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="font-display text-lg font-medium">{photo.title}</span>
                <Expand className="h-4 w-4 shrink-0 text-[#DFC59B]" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={slides}
        animation={{ fade: 300, swipe: 400 }}
      />
    </section>
  );
}
