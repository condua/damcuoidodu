import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Heart, Loader2, Send } from 'lucide-react';
import { GuestbookEntry, INITIAL_GUESTBOOK } from '../data/weddingData';
import { validateGuestbook } from '../utils/validation';
import { SectionHeading } from './SectionHeading';

interface GuestbookProps {
  onToast: (message: string) => void;
}

export function Guestbook({ onToast }: GuestbookProps) {
  const [entries, setEntries] = useState<GuestbookEntry[]>(INITIAL_GUESTBOOK);
  const [author, setAuthor] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/guestbook')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.entries)) {
          setEntries(data.entries);
        }
      })
      .catch(() => {
        // Keep seeded wishes if offline
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateGuestbook({ author, relation, message });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: author.trim(),
          relation: relation.trim() || 'Khách mời thân thiết',
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Không thể gửi lời chúc lúc này.');
      }

      const data = await response.json();
      if (data.entry) {
        setEntries((prev) => [data.entry, ...prev]);
      }
      setAuthor('');
      setRelation('');
      setMessage('');
      onToast('Lời chúc của bạn đã được lưu vào Sổ Lưu Bút!');
    } catch {
      onToast('Có lỗi kết nối, vui lòng thử lại.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="guestbook" className="bg-[#FAF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Sổ Lưu Bút"
          title="Gửi Lời Chúc Hạnh Phúc"
          subtitle="Mỗi lời chúc của Quý khách là món quà tinh thần quý giá đồng hành cùng tụi mình trong chặng đường mới."
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Wish Form */}
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            onSubmit={handleSubmit}
            noValidate
            className="wedding-card space-y-4 p-6 sm:p-8 lg:col-span-5"
          >
            <h3 className="font-display text-2xl font-semibold text-[#2A221B]">
              Viết lời chúc của bạn
            </h3>

            <div>
              <label
                htmlFor="gb-author"
                className="block text-xs font-medium tracking-wider text-[#2A221B] uppercase"
              >
                Tên của bạn *
              </label>
              <input
                id="gb-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Ví dụ: Trần Quốc Bảo"
                className="mt-1.5 w-full rounded-lg border border-[#D8CBB8] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#2A221B] outline-none focus:border-[#8A6533] focus:bg-white"
              />
              {errors.author && (
                <p className="mt-1 text-xs text-[#9E2A2B]">{errors.author}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="gb-relation"
                className="block text-xs font-medium tracking-wider text-[#2A221B] uppercase"
              >
                Mối quan hệ (tùy chọn)
              </label>
              <input
                id="gb-relation"
                type="text"
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder="Ví dụ: Bạn đại học, Đồng nghiệp..."
                className="mt-1.5 w-full rounded-lg border border-[#D8CBB8] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#2A221B] outline-none focus:border-[#8A6533] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="gb-message"
                className="block text-xs font-medium tracking-wider text-[#2A221B] uppercase"
              >
                Lời chúc *
              </label>
              <textarea
                id="gb-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Chúc Minh Anh & Hoàng Nam trăm năm hạnh phúc..."
                className="mt-1.5 w-full rounded-lg border border-[#D8CBB8] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#2A221B] outline-none focus:border-[#8A6533] focus:bg-white"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-[#9E2A2B]">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="wedding-btn-primary w-full cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Đang đăng lời chúc...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Gửi lời chúc
                </>
              )}
            </button>
          </motion.form>

          {/* Wishes Feed */}
          <div className="space-y-4 lg:col-span-7" data-testid="guestbook-list">
            {entries.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25) }}
                className="wedding-card p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-display text-xl font-semibold text-[#2A221B]">
                      {entry.author}
                    </h4>
                    <p className="text-xs text-[#8A6533]">{entry.relation}</p>
                  </div>
                  <Heart className="h-4 w-4 shrink-0 text-[#B08850]" strokeWidth={1.5} />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#574C42]">
                  “{entry.message}”
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
