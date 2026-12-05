import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

interface BackToTopProps {
  onClick: () => void;
}

export function BackToTop({ onClick }: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={onClick}
          aria-label="Quay lên đầu trang"
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 10 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="fixed right-5 bottom-5 z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#DFC59B]/75 bg-[#2A221B]/90 text-[#DFC59B] shadow-lg backdrop-blur-md transition-colors hover:bg-[#3A2E25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC59B]"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
