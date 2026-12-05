import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Disc3, Music, Pause } from 'lucide-react';

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const stopMusic = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
    setPlaying(false);
  };

  useEffect(() => {
    return () => {
      stopMusic();
    };
  }, []);

  const togglePlay = () => {
    if (playing) {
      stopMusic();
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      ctxRef.current = ctx;

      // Gentle romantic piano-like arpeggio progression (Cmaj7 -> Am9 -> Fmaj7 -> G6)
      const chords = [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 493.88],
        [174.61, 220.0, 261.63, 329.63],
        [196.0, 246.94, 293.66, 329.63],
      ];
      let step = 0;

      const playNote = (freq: number, startOffset: number) => {
        if (!ctxRef.current || ctxRef.current.state === 'closed') return;
        const activeCtx = ctxRef.current;
        const osc = activeCtx.createOscillator();
        const gain = activeCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, activeCtx.currentTime + startOffset);

        gain.gain.setValueAtTime(0.0001, activeCtx.currentTime + startOffset);
        gain.gain.exponentialRampToValueAtTime(0.035, activeCtx.currentTime + startOffset + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, activeCtx.currentTime + startOffset + 1.4);

        osc.connect(gain);
        gain.connect(activeCtx.destination);
        osc.start(activeCtx.currentTime + startOffset);
        osc.stop(activeCtx.currentTime + startOffset + 1.45);
      };

      const triggerBar = () => {
        if (!ctxRef.current || ctxRef.current.state === 'closed') return;
        const chord = chords[step % chords.length];
        chord.forEach((freq, idx) => {
          playNote(freq, idx * 0.35);
        });
        step += 1;
      };

      triggerBar();
      timerRef.current = window.setInterval(triggerBar, 2200);
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={togglePlay}
      aria-label={playing ? 'Tạm dừng nhạc nền đám cưới' : 'Phát nhạc nền đám cưới'}
      aria-pressed={playing}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 left-5 z-30 inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full border border-[#DFC59B]/75 bg-[#2A221B]/90 px-4 text-xs font-medium text-[#FAF7F2] shadow-lg backdrop-blur-md transition-colors hover:bg-[#3A2E25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC59B]"
    >
      {playing ? (
        <>
          <Disc3 className="h-4 w-4 animate-spin text-[#DFC59B]" style={{ animationDuration: '4s' }} />
          <span className="hidden sm:inline">Đang phát nhạc</span>
          <Pause className="h-3.5 w-3.5 text-[#DFC59B]" />
        </>
      ) : (
        <>
          <Music className="h-4 w-4 text-[#DFC59B]" />
          <span className="hidden sm:inline">Nhạc nền</span>
        </>
      )}
    </motion.button>
  );
}
