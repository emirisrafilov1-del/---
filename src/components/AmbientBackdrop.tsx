import { motion, useReducedMotion } from 'motion/react';

function EightPointStar({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="22"
        y="22"
        width="56"
        height="56"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="22"
        y="22"
        width="56"
        height="56"
        rx="2"
        transform="rotate(45 50 50)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function AmbientBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Top-right slowly rotating geometric star */}
      <motion.div
        animate={{
          rotate: [0, 360],
          y: [0, -14, 0],
        }}
        transition={{
          rotate: { duration: 90, repeat: Infinity, ease: 'linear' },
          y: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute -top-16 right-[6%] w-56 h-56 text-[#7C5426]/[0.05] dark:text-[#D4A36A]/[0.06]"
      >
        <EightPointStar className="w-full h-full" />
      </motion.div>

      {/* Mid-left gentle floating geometric star */}
      <motion.div
        animate={{
          rotate: [360, 0],
          y: [0, 18, 0],
          x: [0, 8, 0],
        }}
        transition={{
          rotate: { duration: 110, repeat: Infinity, ease: 'linear' },
          y: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
          x: { duration: 15, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="hidden md:block absolute top-[44%] -left-20 w-64 h-64 text-[#7C5426]/[0.045] dark:text-[#D4A36A]/[0.055]"
      >
        <EightPointStar className="w-full h-full" />
      </motion.div>

      {/* Bottom-right breathing warm aura */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-[-12%] right-[-8%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(124,84,38,0.08)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(200,148,86,0.09)_0%,transparent_70%)]"
      />
    </div>
  );
}
