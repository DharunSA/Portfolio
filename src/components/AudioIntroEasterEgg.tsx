import { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { IOS_EASE } from '@/components/ui/MotionPrimitives';

export default function AudioIntroEasterEgg() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const audio = new Audio('/Audio_Intro.mp3');
    audio.preload = 'metadata';
    audioRef.current = audio;

    const onTimeUpdate = () => {
      if (audio.duration && !Number.isNaN(audio.duration)) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };
    const onEnded = () => {
      setPlaying(false);
      setProgress(0);
    };
    const onPause = () => setPlaying(false);
    const onPlay = () => setPlaying(true);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('play', onPlay);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('play', onPlay);
      audioRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
    } else {
      audio.play().catch(() => {
        setPlaying(false);
      });
    }
  };

  return (
    <div className="w-full font-instrumentsans">
      <div
        className={`relative overflow-hidden w-full flex items-center justify-between gap-2.5 pl-3.5 pr-2.5 py-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#141414] shadow-sm transition-shadow duration-200 hover:border-zinc-300 dark:hover:border-zinc-700 ${
          playing ? '' : 'animate-float-gentle'
        }`}
      >
        {/* Floating text */}
        <p className="text-[11.5px] leading-snug text-zinc-700 dark:text-zinc-300 font-normal select-none">
          This is what I sound like when people visit my portfolio, btw. 🗿⚡
        </p>

        {/* Play/Pause Easter Egg button */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause intro audio' : 'Play intro audio'}
          title={playing ? 'Pause intro' : 'Play intro'}
          className="relative shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:scale-105 active:scale-95 transition-transform shadow-sm cursor-pointer"
        >
          <AnimatePresence mode="wait" initial={false}>
            {playing ? (
              <motion.span
                key="pause"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.14, ease: IOS_EASE }}
                className="flex items-center justify-center"
              >
                <Pause size={13} className="fill-current" />
              </motion.span>
            ) : (
              <motion.span
                key="play"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.14, ease: IOS_EASE }}
                className="flex items-center justify-center"
              >
                <Play size={13} className="fill-current ml-0.5" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* Subtle playback progress bar along bottom edge */}
        {(playing || progress > 0) && (
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-zinc-200 dark:bg-zinc-800"
          >
            <div
              className="h-full bg-zinc-900 dark:bg-zinc-100 transition-[width] duration-150 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
