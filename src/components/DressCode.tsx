import { motion } from 'motion/react';
import { DRESS_CODE } from '../data/weddingData';
import { SectionHeading } from './SectionHeading';

export function DressCode() {
  return (
    <section id="dresscode" className="bg-[#FAF7F2] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          kicker="Trang Phục Tham Dự"
          title="Gợi Ý Dress Code"
          subtitle="Để bức ảnh kỷ niệm thêm phần đồng điệu, Quý khách có thể lựa chọn trang phục theo bảng màu thanh nhã dưới đây."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {DRESS_CODE.map((swatch, idx) => (
            <motion.div
              key={swatch.name}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="wedding-card flex flex-col items-center p-5 text-center"
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: swatch.hex }}
                className="h-14 w-14 rounded-full border border-[#D8CBB8] shadow-inner"
              />
              <h3 className="font-display mt-4 text-xl font-semibold text-[#2A221B]">
                {swatch.name}
              </h3>
              <p className="mt-1 text-xs text-[#6C5F53]">{swatch.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
