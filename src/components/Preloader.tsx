import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export function Preloader() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 1050);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0A] text-[#F7F4ED]"
          aria-live="polite"
          aria-label="Loading CMF Clotet Ventures"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-6 px-6 text-center"
          >
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#C9A86A]/40 bg-white/5 p-1.5 shadow-[0_0_60px_rgba(201,168,106,0.22)]">
              <img
                src="/images/cmf-logo.png"
                alt="The Claretian Missionaries (CMF) emblem"
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-full bg-white p-1 object-contain"
              />
            </div>

            <div>
              <p className="font-editorial text-3xl font-semibold tracking-wide text-white sm:text-4xl">
                CMF Clotet <span className="italic text-[#C9A86A]">Ventures</span>
              </p>
              <p className="mt-1.5 text-[11px] font-medium tracking-[0.26em] uppercase text-[#C9A86A]/90">
                Claretian Missionaries · Lagos
              </p>
            </div>

            <div className="h-[1px] w-48 overflow-hidden bg-white/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left bg-[#C9A86A]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
