import { motion } from 'motion/react';
import { Calendar, MapPin } from 'lucide-react';
import { COUPLE_INFO } from '../data/weddingData';
import { SectionHeading } from './SectionHeading';

export function FamilyInfo() {
  const families = [
    {
      id: 'bride-family',
      label: 'Gia Đình Nhà Gái · Lễ Vu Quy',
      parents: COUPLE_INFO.bride.parents,
      childRole: 'Ái nữ',
      childName: COUPLE_INFO.bride.fullName,
      initialX: -24,
    },
    {
      id: 'groom-family',
      label: 'Gia Đình Nhà Trai · Lễ Tân Hôn',
      parents: COUPLE_INFO.groom.parents,
      childRole: 'Trưởng nam',
      childName: COUPLE_INFO.groom.fullName,
      initialX: 24,
    },
  ];

  return (
    <section id="family" className="bg-[#FAF7F2] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          kicker="Song Hỷ Lâm Môn"
          title="Trân Trọng Báo Tin"
          subtitle="Lễ cưới được cử hành ấm cúng tại Tư gia Nhà Gái (19/12/2026) và Tư gia Nhà Trai (20/12/2026)."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {families.map((fam) => (
            <motion.div
              key={fam.id}
              initial={{ opacity: 0, x: fam.initialX }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="wedding-card flex flex-col justify-between p-8 text-center"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.22em] text-[#8A6533] uppercase">
                  {fam.label}
                </p>

                <div className="mt-5 space-y-1.5 text-base font-medium text-[#2A221B] sm:text-lg">
                  <p>{fam.parents.father}</p>
                  <p>{fam.parents.mother}</p>
                </div>

                <div className="mt-4 flex items-start justify-center gap-1.5 text-xs leading-relaxed text-[#6C5F53]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B08850]" />
                  <span>{fam.parents.address}</span>
                </div>

                <div className="mt-2 flex items-center justify-center gap-1.5 text-xs font-medium text-[#8A6533]">
                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                  <span>{fam.parents.weddingDate}</span>
                </div>
              </div>

              <div>
                <div className="mx-auto my-5 h-px w-16 bg-[#E5DAC9]" aria-hidden="true" />
                <p className="text-xs tracking-[0.16em] text-[#8A6533] uppercase">
                  {fam.childRole}
                </p>
                <p className="font-display mt-1.5 text-2xl font-semibold text-[#2A221B]">
                  {fam.childName}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
