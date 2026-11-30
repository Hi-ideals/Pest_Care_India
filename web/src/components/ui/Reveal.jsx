import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// Different entrance "feels" so the whole site doesn't fade-up identically —
// pick the one that suits each section (see call sites for which is used where).
const VARIANTS = {
  up: { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55, ease: EASE } },
  down: { initial: { opacity: 0, y: -28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55, ease: EASE } },
  left: { initial: { opacity: 0, x: -48 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.6, ease: EASE } },
  right: { initial: { opacity: 0, x: 48 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.6, ease: EASE } },
  scale: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { type: 'spring', stiffness: 260, damping: 20 },
  },
  zoom: { initial: { opacity: 0, scale: 1.12 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.6, ease: EASE } },
  tilt: {
    initial: { opacity: 0, rotate: -6, y: 20 },
    animate: { opacity: 1, rotate: 0, y: 0 },
    transition: { type: 'spring', stiffness: 220, damping: 18 },
  },
};

// Scroll-triggered entrance wrapper used throughout the site. `variant` picks
// the motion style (see VARIANTS above); `delay` staggers siblings in a grid.
export function Reveal({ children, variant = 'up', delay = 0, className = '', as = 'div', ...props }) {
  const Component = motion[as] || motion.div;
  const { initial, animate, transition } = VARIANTS[variant] || VARIANTS.up;

  return (
    <Component
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ ...transition, delay: (transition.delay || 0) + delay }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}
