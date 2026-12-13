import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export function AmbientBackdrop() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    mass: 0.7,
  });

  // Gentle vertical parallax & micro-scale for depth on the I | T monogram
  const monogramY = useTransform(smoothProgress, [0, 1], [38, -72]);
  const monogramScale = useTransform(smoothProgress, [0, 1], [1, 1.045]);
  const ornamentY = useTransform(smoothProgress, [0, 1], [0, 56]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle weathered khaki parchment washes & edge wear — Light mode */}
      <div
        className="absolute inset-0 opacity-100 dark:opacity-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 8% 8%, rgba(138, 118, 88, 0.24) 0%, transparent 60%), radial-gradient(ellipse 65% 48% at 92% 16%, rgba(132, 112, 82, 0.20) 0%, transparent 58%), radial-gradient(ellipse 80% 55% at 86% 92%, rgba(124, 104, 76, 0.22) 0%, transparent 60%), radial-gradient(circle at 50% 50%, transparent 54%, rgba(64, 52, 36, 0.20) 100%)',
          boxShadow: 'inset 0 0 95px rgba(52, 42, 28, 0.18)',
        }}
      />

      {/* Deep pitch-black with subtle khaki spotlight glow — Dark mode (matching cap logo surround) */}
      <div
        className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(ellipse 68% 52% at 50% 35%, rgba(196, 179, 149, 0.085) 0%, transparent 62%), radial-gradient(ellipse 65% 45% at 85% 85%, rgba(164, 146, 116, 0.05) 0%, transparent 58%), radial-gradient(circle at 50% 50%, transparent 45%, rgba(0, 0, 0, 0.72) 100%)',
          boxShadow: 'inset 0 0 130px rgba(0, 0, 0, 0.75)',
        }}
      />

      {/* Crisp parchment fiber grain & lightly weathered speckles/foxing */}
      <div className="parchment-grain absolute inset-0 opacity-[0.34] dark:opacity-[0.16] mix-blend-multiply dark:mix-blend-soft-light" />
      <div className="parchment-scuffs absolute inset-0 opacity-90 dark:opacity-28" />

      {/* Bold black background monogram I | T with slow parallax depth */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: monogramY, scale: monogramScale }
        }
        className="absolute inset-0 flex items-center justify-center px-2 will-change-transform"
      >
        <svg
          viewBox="0 0 520 240"
          className="w-[104vw] max-w-[1420px] h-auto text-[#070605] opacity-[0.095] dark:opacity-[0.65] dark:drop-shadow-[0_0_24px_rgba(196,179,149,0.12)]"
        >
          <text
            x="260"
            y="182"
            textAnchor="middle"
            fontSize="224"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinejoin="round"
            paintOrder="stroke fill"
            className="font-display font-bold tracking-[0.03em] dark:[stroke:rgba(196,179,149,0.16)] dark:[stroke-width:2px]"
          >
            I | T
          </text>
        </svg>
      </motion.div>

      {/* Subtle light scratches, edge wear nicks & delicate fold creases */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.24] dark:opacity-[0.14] text-[#6A5134] dark:text-[#C5B190]"
        preserveAspectRatio="none"
        viewBox="0 0 1200 1200"
        fill="none"
      >
        {/* Subtle horizontal & diagonal parchment fold creases */}
        <path
          d="M-10 248 C 210 256, 460 239, 780 247 C 960 252, 1100 242, 1210 249"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="12 8 3 14"
        />
        <path
          d="M-10 865 C 290 854, 670 876, 1210 858"
          stroke="currentColor"
          strokeWidth="0.65"
          strokeDasharray="18 10 5 18"
        />
        <path
          d="M 135 -10 C 128 280, 142 640, 131 1210"
          stroke="currentColor"
          strokeWidth="0.55"
          strokeDasharray="8 16 2 12"
        />

        {/* Small organic scuff scratches & corner/edge wear marks */}
        <path d="M 48 112 L 88 94 L 106 102" stroke="currentColor" strokeWidth="0.85" />
        <path d="M 58 124 L 74 118" stroke="currentColor" strokeWidth="0.7" />
        <path d="M 1092 146 L 1148 172" stroke="currentColor" strokeWidth="0.8" />
        <path d="M 1114 166 L 1138 158" stroke="currentColor" strokeWidth="0.65" />
        <path d="M 96 988 L 138 1018 L 128 1032" stroke="currentColor" strokeWidth="0.85" />
        <path d="M 1044 1024 L 1096 992" stroke="currentColor" strokeWidth="0.8" />
        <path d="M 380 420 Q 405 408 424 416" stroke="currentColor" strokeWidth="0.65" />
        <path d="M 860 560 Q 885 574 912 562" stroke="currentColor" strokeWidth="0.65" />
        <path d="M 240 695 L 266 686" stroke="currentColor" strokeWidth="0.6" />
        <path d="M 940 315 L 972 328" stroke="currentColor" strokeWidth="0.6" />

        {/* Subtle notched/frayed edge ticks along left & right outer borders */}
        <path
          d="M 0 180 L 14 186 L 5 194 L 18 202 L 0 210"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.55"
        />
        <path
          d="M 1200 410 L 1184 418 L 1193 428 L 1180 436 L 1200 444"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.55"
        />
        <path
          d="M 0 710 L 16 716 L 8 726 L 0 732"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.5"
        />
        <path
          d="M 1200 910 L 1185 918 L 1194 926 L 1200 934"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.5"
        />
      </svg>

      {/* Subtle warm sandy-khaki geometric ornament top-right with differential parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: ornamentY }}
        className="absolute -top-28 -right-28 will-change-transform"
      >
        <motion.svg
          viewBox="0 0 400 400"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 140, repeat: Infinity, ease: 'linear' }}
          className="w-[420px] h-[420px] text-[#7D6546]/[0.06] dark:text-[#C9B696]/[0.05]"
          fill="none"
        >
          <rect
            x="70"
            y="70"
            width="260"
            height="260"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <rect
            x="70"
            y="70"
            width="260"
            height="260"
            rx="4"
            transform="rotate(45 200 200)"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="92" stroke="currentColor" strokeWidth="0.8" />
        </motion.svg>
      </motion.div>

      {/* Secondary soft ambient halo bottom-left */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, -18, 0],
                opacity: [0.35, 0.62, 0.35],
              }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(145,120,86,0.15)_0%,rgba(235,225,206,0)_70%)] dark:bg-[radial-gradient(circle,rgba(198,177,141,0.08)_0%,rgba(16,15,13,0)_70%)]"
      />
    </div>
  );
}
