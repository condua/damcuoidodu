import { motion } from 'motion/react';
import { COUPLE_INFO } from '../data/weddingData';
import { SectionHeading } from './SectionHeading';

export function FamilyInfo() {
  const families = [
    {
      id: 'bride-family',
      label: 'Gia Đình Nhà Gái',
      parents: COUPLE_INFO.bride.parents,
      childRole: 'Ái nữ',
      childName: COUPLE_INFO.bride.fullName,
      initialX: -24,
    },
    {
      id: 'groom-family',
      label: 'Gia Đình Nhà Trai',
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
          subtitle="Sự hiện diện của Quý vị là niềm vinh hạnh lớn lao đối với hai bên gia đình chúng tôi."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {families.map((fam) => (
            <motion.div
              key={fam.id}
              initial={{ opacity: 0, x: fam.initialX }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="wedding-card p-8 text-center"
            >
              <p className="text-xs font-medium tracking-[0.22em] text-[#8A6533] uppercase">
                {fam.label}
              </p>

              <div className="mt-5 space-y-1.5 text-base font-medium text-[#2A221B] sm:text-lg">
                <p>{fam.parents.father}</p>
                <p>{fam.parents.mother}</p>
              </div>

              <p className="mt-2 text-xs text-[#6C5F53]">{fam.parents.address}</p>

              <div className="mx-auto my-5 h-px w-16 bg-[#E5DAC9]" aria-hidden="true" />

              <p className="text-xs tracking-[0.16em] text-[#8A6533] uppercase">
                {fam.childRole}
              </p>
              <p className="font-display mt-1.5 text-2xl font-semibold text-[#2A221B]">
                {fam.childName}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
