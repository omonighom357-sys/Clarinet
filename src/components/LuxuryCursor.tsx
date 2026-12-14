import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function LuxuryCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'interactive' | 'view'>('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="view"]')) {
        setCursorMode('view');
      } else if (target?.closest('a, button, select, input, [role="button"]')) {
        setCursorMode('interactive');
      } else {
        setCursorMode('default');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY, visible]);

  if (!enabled || !visible) return null;

  const size = cursorMode === 'view' ? 52 : cursorMode === 'interactive' ? 36 : 20;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[99] hidden lg:flex items-center justify-center rounded-full border border-[#C9A86A]/70 backdrop-invert-[0.04] transition-[width,height,background-color] duration-200"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
        width: size,
        height: size,
        backgroundColor:
          cursorMode === 'view'
            ? 'rgba(201, 168, 106, 0.16)'
            : cursorMode === 'interactive'
              ? 'rgba(201, 168, 106, 0.08)'
              : 'transparent',
      }}
    >
      {cursorMode === 'view' && (
        <span className="text-[9px] font-bold uppercase tracking-widest text-[#0A0A0A]">
          View
        </span>
      )}
    </motion.div>
  );
}
