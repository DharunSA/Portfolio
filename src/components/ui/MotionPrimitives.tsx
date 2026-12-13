import type { ReactNode } from 'react';
import { motion, type Transition, type Variants } from 'framer-motion';

/**
 * Apple / iOS-inspired motion curves & spring constants.
 * Smooth takeoff with long, zero-bounce deceleration.
 */
export const IOS_EASE = [0.22, 1, 0.36, 1] as const;
export const IOS_SHEET_EASE = [0.32, 0.72, 0, 1] as const;

export const IOS_SPRING: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
  mass: 0.85,
};

export const IOS_SOFT_SPRING: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
  mass: 0.95,
};

export const IOS_VIEWPORT = {
  once: true,
  amount: 0.08,
  margin: '0px 0px -24px 0px',
} as const;

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: (staggerDelay = 0.055) => ({
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.02,
    },
  }),
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.988 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.48,
      ease: IOS_EASE,
    },
  },
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
  immediate?: boolean;
}

/** Subtle GPU-composited fade + soft settle, tuned like iOS UI transitions. */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 14,
  scale = 0.99,
  immediate = false,
}: RevealProps) {
  const initial = { opacity: 0, y, scale };
  const target = { opacity: 1, y: 0, scale: 1 };
  const transition: Transition = {
    duration: 0.52,
    delay,
    ease: IOS_EASE,
  };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={target}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={IOS_VIEWPORT}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerListProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  immediate?: boolean;
}

export function StaggerList({
  children,
  className = '',
  staggerDelay = 0.055,
  immediate = false,
}: StaggerListProps) {
  if (immediate) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        custom={staggerDelay}
        variants={staggerContainerVariants}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={IOS_VIEWPORT}
      custom={staggerDelay}
      variants={staggerContainerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
}
