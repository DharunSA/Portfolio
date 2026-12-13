import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '@/data/siteConfig';
import { IOS_SPRING, Reveal } from '@/components/ui/MotionPrimitives';

const Contact = () => {
  const { email, socials } = siteConfig;
  const [localTime, setLocalTime] = useState('');
  const currentYear = new Date().getFullYear();

  // Live IST clock
  useEffect(() => {
    const updateTime = () =>
      setLocalTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: siteConfig.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    updateTime();
    const id = setInterval(updateTime, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* ── Contact CTA with Footer Video Background ──────── */}
      <section
        id="contact"
        className="w-full max-w-2xl mx-auto px-4 lg:px-0 pt-0 pb-10"
      >
        <Reveal y={16} scale={0.988} className="relative w-full overflow-hidden rounded-xl border-2 border-border-primary card-inset-shadow px-6 sm:px-10 py-14 sm:py-16 flex flex-col items-center justify-center text-center bg-[#0b0d13]">
          {/* Background Video */}
          <video
            src="/footer.mp4"
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none scale-[1.02]"
          />

          {/* Readability Scrim Overlay (balances bright golden highlights & dark tones) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none backdrop-blur-[1px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(10, 12, 18, 0.58) 0%, rgba(10, 12, 18, 0.68) 55%, rgba(10, 12, 18, 0.82) 100%)',
            }}
          />

          {/* Overlayed Content */}
          <div className="relative z-10 max-w-xl w-full flex flex-col items-center justify-center gap-4">
            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl font-instrumentserif font-light text-white drop-shadow-sm">
              Let&apos;s work together.
            </h2>

            <p className="text-zinc-200 font-instrumentsans text-[15px] max-w-md leading-relaxed drop-shadow-sm">
              I&apos;m always open to interesting collaborations, full-stack projects, or just a good conversation about tech. Reach out!
            </p>

            {/* Primary CTA */}
            <motion.a
              href={`mailto:${email}`}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={IOS_SPRING}
              className="mt-2 px-6 py-2.5 rounded-md border border-white/25 bg-black/45 backdrop-blur-md text-sm font-medium text-white hover:bg-white/15 hover:border-white/50 transition-colors duration-200 font-instrumentsans shadow-lg"
            >
              {email}
            </motion.a>

            {/* Social icons */}
            <div className="flex items-center gap-4 mt-2 text-zinc-300">
              <motion.a
                href={socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.9 }}
                transition={IOS_SPRING}
                className="hover:text-white transition-colors duration-200"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </motion.a>
              <motion.a
                href={socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.9 }}
                transition={IOS_SPRING}
                className="hover:text-white transition-colors duration-200"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </motion.a>
              <motion.a
                href={`mailto:${email}`}
                aria-label="Email"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.9 }}
                transition={IOS_SPRING}
                className="hover:text-white transition-colors duration-200"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </motion.a>
            </div>

            {/* Quote */}
            <p className="text-center text-xl font-instrumentserif font-medium text-zinc-200/95 mt-4 drop-shadow-sm">
              &ldquo;Never stop building&rdquo;
            </p>
          </div>
        </Reveal>
      </section>

      {/* ── Footer ────────────────────────────────────────── */}
      <footer className="w-full flex justify-center items-center pb-12 pt-4 px-4 lg:px-0">
        <div className="relative z-10 w-full max-w-2xl pt-4 pb-2 px-0">
          <div className="flex flex-col md:flex-row justify-between items-center gap-1 md:gap-2 text-sm text-text-primary border-t border-border-primary pt-4 font-instrumentsans">
            <span>
              Crafted with <span className="text-red-500">❤️</span> by{' '}
              <span className="text-text-secondary">{siteConfig.name}</span>
            </span>
            <span className="hidden md:inline text-border-primary">·</span>
            <span className="text-text-secondary">{localTime} IST</span>
            <span className="hidden md:inline text-border-primary">·</span>
            <span>&copy; {currentYear} All rights reserved</span>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Contact;
