import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, MapPin, Navigation } from 'lucide-react';
import { VENUE_INFO, WEDDING_IMAGES } from '../data/weddingData';
import { copyToClipboard } from '../utils/clipboard';
import { SectionHeading } from './SectionHeading';
import { SafeImage } from './SafeImage';

export function WeddingLocation() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const ok = await copyToClipboard(`${VENUE_INFO.name} - ${VENUE_INFO.address}`);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="location" className="bg-[#F3EDE3] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Địa Điểm Tổ Chức"
          title="Không Gian Tiệc Cưới"
          subtitle="Tọa lạc tại trung tâm Quận 1, không gian sảnh kính thoáng đãng hòa quyện cùng ánh nến và hoa tươi."
        />

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-xl border border-[#E5DAC9] bg-[#FAF7F2] lg:col-span-7"
          >
            <div className="relative h-full min-h-[300px] w-full overflow-hidden">
              <SafeImage
                src={WEDDING_IMAGES.ceremony}
                alt="Không gian sảnh tiệc GEM Center"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="wedding-card flex flex-col justify-between p-7 sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#8A6533] uppercase">
                <MapPin className="h-4 w-4" />
                <span>TP. Hồ Chí Minh</span>
              </div>

              <h3 className="font-display mt-3 text-3xl font-semibold text-[#2A221B]">
                {VENUE_INFO.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#6C5F53]">
                {VENUE_INFO.address}
              </p>

              <div className="my-6 space-y-2.5 border-y border-[#E5DAC9] py-5 text-sm text-[#2A221B]">
                <p>{VENUE_INFO.ceremonyTime}</p>
                <p>{VENUE_INFO.banquetTime}</p>
                <p className="text-xs text-[#6C5F53]">{VENUE_INFO.valetNote}</p>
              </div>

              <p className="text-xs tabular-nums text-[#8A6533]">
                {VENUE_INFO.coordinatesLabel}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={VENUE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wedding-btn-primary"
              >
                <Navigation className="h-4 w-4" />
                Mở Google Maps
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="wedding-btn-outline cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" />
                    Đã sao chép địa chỉ
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Sao chép địa chỉ
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
