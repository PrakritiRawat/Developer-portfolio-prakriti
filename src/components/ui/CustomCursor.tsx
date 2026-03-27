'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const rafRef = useRef<number>(0);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Dot follows cursor directly (fast)
  const dotX = useSpring(mouseX, { stiffness: 1000, damping: 50, mass: 0.1 });
  const dotY = useSpring(mouseY, { stiffness: 1000, damping: 50, mass: 0.1 });

  // Ring trails behind (slower, springy)
  const ringX = useSpring(mouseX, { stiffness: 200, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 200, damping: 28, mass: 0.5 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      });
    };

    const handleEnter = () => setVisible(true);
    const handleLeave = () => setVisible(false);
    const handleDown  = () => setClicking(true);
    const handleUp    = () => setClicking(false);

    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('a, button, [role="button"], input, textarea, select, label, [tabindex]')
      ) {
        setHovering(true);
      }
    };
    const handleHoverEnd = () => setHovering(false);

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseenter', handleEnter);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mousedown', handleDown);
    document.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseover', handleHoverStart);
    document.addEventListener('mouseout', handleHoverEnd);

    return () => {
      cancelAnimationFrame(rafRef.current);
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseenter', handleEnter);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mousedown', handleDown);
      document.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseover', handleHoverStart);
      document.removeEventListener('mouseout', handleHoverEnd);
    };
  }, [mouseX, mouseY]);

  const ringSize = hovering ? 36 : clicking ? 14 : 24;
  const ringOpacity = visible ? (hovering ? 0.7 : 0.45) : 0;
  const dotOpacity = visible ? 1 : 0;

  return (
    <>
      {/* Trailing ring */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: ringSize,
          height: ringSize,
          borderRadius: '50%',
          border: '1.5px solid var(--tab-active-top)',
          opacity: ringOpacity,
          pointerEvents: 'none',
          zIndex: 99999,
          mixBlendMode: 'screen',
          transition: 'width 0.2s ease, height 0.2s ease, opacity 0.15s ease',
          boxShadow: hovering ? '0 0 12px 2px var(--glow-color)' : 'none',
        }}
      />

      {/* Sharp center dot */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          width: clicking ? 3 : 5,
          height: clicking ? 3 : 5,
          borderRadius: '50%',
          background: 'var(--tab-active-top)',
          opacity: dotOpacity,
          pointerEvents: 'none',
          zIndex: 99999,
          transition: 'width 0.1s ease, height 0.1s ease, opacity 0.15s ease',
          boxShadow: '0 0 6px 1px var(--glow-color)',
        }}
      />
    </>
  );
}
