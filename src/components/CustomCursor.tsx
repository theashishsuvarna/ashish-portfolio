import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [cursorType, setCursorType] = useState<'default' | 'text' | 'pointer' | 'project'>('default');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Subtle spring interpolation
  const springX = useSpring(mouseX, { damping: 30, stiffness: 450, mass: 0.3 });
  const springY = useSpring(mouseY, { damping: 30, stiffness: 450, mass: 0.3 });

  useEffect(() => {
    // Only enable on desktop pointer devices
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const projectEl = target.closest('[data-cursor="project"]');
      const pointerEl = target.closest('button, a, input, [role="button"], [data-cursor="pointer"]');

      if (projectEl) {
        setCursorType('project');
      } else if (pointerEl) {
        setCursorType('pointer');
      } else {
        setCursorType('default');
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden select-none">
      <motion.div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center font-mono pointer-events-none"
        style={{
          x: springX,
          y: springY,
        }}
        animate={{
          width: cursorType === 'project' ? 76 : cursorType === 'pointer' ? 14 : 7,
          height: cursorType === 'project' ? 76 : cursorType === 'pointer' ? 14 : 7,
          backgroundColor:
            cursorType === 'project'
              ? 'rgba(9, 9, 11, 0.96)'
              : 'currentColor',
          color: '#ffffff',
          borderRadius: 9999,
          boxShadow:
            cursorType === 'project'
              ? '0 10px 30px -5px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.15)'
              : 'none',
        }}
        transition={{ type: 'spring', damping: 28, stiffness: 400 }}
      >
        {cursorType === 'project' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center leading-none text-zinc-100"
          >
            <span className="text-[10px] font-bold tracking-widest uppercase">VIEW</span>
            <span className="text-xs mt-1">→</span>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
