import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { CEREMONY_VENUES } from '../data/weddingData';
import { copyToClipboard } from '../utils/clipboard';
import { buildGoogleMapsEmbedUrl } from '../utils/maps';
import { SectionHeading } from './SectionHeading';

export function WeddingLocation() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [loadedMaps, setLoadedMaps] = useState<Record<string, boolean>>({});
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyAddress = async (id: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      setCopiedId(id);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
        copyTimerRef.current = null;
      }, 2400);
    }
  };

  return (
    <section id="location" className="relative overflow-hidden bg-[#F3EDE3] py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(223,197,155,0.22),transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Địa Điểm Tổ Chức"
          title="Tư Gia Nhà Gái & Tư Gia Nhà Trai"
          subtitle="Hôn lễ được tổ chức trang trọng và ấm cúng tại tư gia hai họ vào hai ngày 19 & 20 tháng 12 năm 2026. Quý khách có thể xem trực tiếp vị trí trên bản đồ Google Maps bên dưới."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {CEREMONY_VENUES.map((venue, idx) => {
            const isCopied = copiedId === venue.id;
            const embedUrl = buildGoogleMapsEmbedUrl(venue.address, 16);
            const isMapLoaded = Boolean(loadedMaps[venue.id]);

            return (
              <motion.article
                key={venue.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="wedding-card relative flex flex-col justify-between overflow-hidden p-6 sm:p-8"
              >
                {/* Subtle traveling champagne sheen */}
                <div
                  aria-hidden="true"
                  style={{ '--sheen-delay': `${idx * 2.2}s` } as React.CSSProperties}
                  className="animate-card-sheen pointer-events-none absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-[#F7E7CA]/25 to-transparent"
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#8A6533] uppercase">
                      <MapPin className="h-4 w-4" />
                      {venue.ceremonyTitle}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A6533]">
                      <Calendar className="h-3.5 w-3.5" />
                      {venue.dateLabel}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-3xl font-semibold text-[#2A221B]">
                    {venue.sideTitle}
                  </h3>

                  <p className="mt-2.5 text-base font-medium leading-relaxed text-[#2A221B]">
                    {venue.address}
                  </p>

                  <div className="my-5 space-y-1.5 border-y border-[#E5DAC9] py-4 text-sm text-[#5E5146]">
                    <p className="font-medium text-[#2A221B]">{venue.timeLabel}</p>
                    <p>{venue.lunarDate}</p>
                    <p className="text-xs leading-relaxed text-[#6C5F53]">{venue.note}</p>
                  </div>

                  {/* Embedded Google Maps Viewport */}
                  <div className="relative overflow-hidden rounded-xl border border-[#DFC59B]/80 bg-[#FAF7F2] shadow-inner">
                    <div className="flex items-center justify-between gap-3 border-b border-[#E5DAC9] bg-[#FAF6EE] px-3.5 py-2 text-[11px] font-medium text-[#6C5F53]">
                      <span className="inline-flex min-w-0 items-center gap-1.5 text-[#8A6533]">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">Google Maps · {venue.sideTitle}</span>
                      </span>
                      <a
                        href={venue.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[#8A6533] hover:text-[#2A221B] hover:underline"
                      >
                        Mở rộng
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    </div>

                    <div className="relative h-[240px] w-full sm:h-[260px]">
                      {!isMapLoaded && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center bg-[#F3EDE3] text-xs text-[#8A6533]"
                        >
                          Đang tải bản đồ Google Maps...
                        </div>
                      )}
                      <iframe
                        title={`Bản đồ Google Maps đến ${venue.sideTitle} (${venue.address})`}
                        src={embedUrl}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                        onLoad={() =>
                          setLoadedMaps((prev) => ({ ...prev, [venue.id]: true }))
                        }
                        className="relative z-10 h-full w-full border-0"
                      />
                    </div>
                  </div>

                  <p className="mt-3 text-xs tabular-nums text-[#8A6533]">
                    {venue.coordinatesLabel}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wedding-btn-primary"
                  >
                    <Navigation className="h-4 w-4" />
                    Chỉ đường Google Maps
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopyAddress(venue.id, `${venue.sideTitle}: ${venue.address}`)
                    }
                    className="wedding-btn-outline cursor-pointer"
                  >
                    {isCopied ? (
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
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
