import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Global fixed background effect — animated aurora blobs.
 * Sits at z-index: -1, behind all page content.
 * Complements the Hero's local blobs with page-wide atmospheric depth.
 */

const BLOBS = [
  {
    // Violet — upper-left, ties into Hero branding
    style: {
      top: '-18vh',
      left: '-18vw',
      width: '85vw',
      height: '75vh',
      background:
        'radial-gradient(ellipse 55% 55% at 50% 50%, rgba(139,92,246,0.16) 0%, transparent 70%)',
    },
    animate: { x: [0, 50, -25, 0], y: [0, -35, 22, 0], scale: [1, 1.07, 0.95, 1] },
    duration: 26,
    delay: 0,
  },
  {
    // Cyan — lower-right, balances the violet
    style: {
      bottom: '-22vh',
      right: '-18vw',
      width: '80vw',
      height: '70vh',
      background:
        'radial-gradient(ellipse 55% 55% at 50% 50%, rgba(6,182,212,0.11) 0%, transparent 70%)',
    },
    animate: { x: [0, -40, 20, 0], y: [0, 30, -20, 0], scale: [1, 0.93, 1.06, 1] },
    duration: 32,
    delay: 5,
  },
  {
    // Amber — center-right, adds warmth in the middle scroll zone
    style: {
      top: '38%',
      right: '-8vw',
      width: '55vw',
      height: '55vh',
      background:
        'radial-gradient(ellipse 55% 55% at 50% 50%, rgba(245,158,11,0.08) 0%, transparent 70%)',
    },
    animate: { x: [0, -28, 14, 0], y: [0, 24, -30, 0], scale: [1, 1.09, 0.92, 1] },
    duration: 23,
    delay: 9,
  },
  {
    // Pink/fuchsia — lower-left, adds depth near CTA / Footer
    style: {
      bottom: '8%',
      left: '-12vw',
      width: '50vw',
      height: '48vh',
      background:
        'radial-gradient(ellipse 55% 55% at 50% 50%, rgba(236,72,153,0.08) 0%, transparent 70%)',
    },
    animate: { x: [0, 26, -12, 0], y: [0, -20, 28, 0], scale: [1, 1.05, 0.96, 1] },
    duration: 28,
    delay: 14,
  },
  {
    // Emerald — upper-right, subtle complement (ties into Services card)
    style: {
      top: '12%',
      right: '-5vw',
      width: '40vw',
      height: '40vh',
      background:
        'radial-gradient(ellipse 55% 55% at 50% 50%, rgba(16,185,129,0.07) 0%, transparent 70%)',
    },
    animate: { x: [0, -18, 8, 0], y: [0, 18, -22, 0], scale: [1, 1.04, 0.97, 1] },
    duration: 20,
    delay: 3,
  },
];

export default function BackgroundEffect() {
  const shouldReduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none overflow-hidden"
      style={{ zIndex: -1 }}
    >
      {BLOBS.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            ...blob.style,
            filter: 'blur(70px)',
            willChange: 'transform',
          }}
          animate={shouldReduce ? {} : blob.animate}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: blob.delay,
            repeatType: 'loop',
          }}
        />
      ))}
    </div>
  );
}
