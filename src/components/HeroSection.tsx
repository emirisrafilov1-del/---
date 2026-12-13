import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Layers } from 'lucide-react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { BRAND_INFO, HERO_METRICS } from '../data/content';

interface HeroSectionProps {
  onOpenInstallModal: () => void;
}

function AnimatedMetricValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.45 });
  const prefersReducedMotion = useReducedMotion();
  const parts = value.match(/^(\d+)(?:\s*\/\s*(\d+))?$/);

  const [display, setDisplay] = useState(() => {
    if (prefersReducedMotion || !parts) return value;
    return parts[2] ? '0 / 0' : '0';
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    if (!parts) {
      setDisplay(value);
      return;
    }

    if (!isInView) return;

    const firstTarget = parseInt(parts[1], 10);
    const secondTarget = parts[2] ? parseInt(parts[2], 10) : null;

    const controls = animate(0, 1, {
      duration: 1.35,
      delay: 0.12,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (progress) => {
        const currentFirst = Math.round(firstTarget * progress);
        if (secondTarget !== null) {
          const currentSecond = Math.round(secondTarget * progress);
          setDisplay(`${currentFirst} / ${currentSecond}`);
        } else {
          setDisplay(String(currentFirst));
        }
      },
    });

    return () => controls.stop();
  }, [value, isInView, prefersReducedMotion, parts]);

  return <span ref={ref}>{display}</span>;
}

export function HeroSection({ onOpenInstallModal }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.09,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 22, filter: 'blur(6px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.66, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-14 sm:pt-18 sm:pb-20 lg:pt-22 lg:pb-22">
      {/* Subtle warm ambient radial aura with gentle breathing motion */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.65, 0.95, 0.65],
              }
        }
        transition={{
          duration: 8.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(124,84,38,0.12)_0%,rgba(247,243,235,0)_70%)] dark:bg-[radial-gradient(circle,rgba(200,148,86,0.12)_0%,rgba(22,20,18,0)_70%)]"
      />

      <div className="max-w-[920px] mx-auto px-4 sm:px-6 text-center">
        <motion.div
          variants={prefersReducedMotion ? undefined : containerVariants}
          initial={prefersReducedMotion ? undefined : 'hidden'}
          animate={prefersReducedMotion ? undefined : 'visible'}
          className="space-y-6 flex flex-col items-center"
        >
          <motion.div
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-[13px] font-medium text-[#7A6142] dark:text-[#CBB694]"
          >
            <span>Приложения разработчика {BRAND_INFO.shortName}</span>
            <span aria-hidden="true">·</span>
            <span>Красота и польза</span>
          </motion.div>

          <motion.h1
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="font-display font-semibold text-[#090807] dark:text-[#F0E8D9] leading-[1.08] tracking-[-0.015em]"
            style={{
              fontSize: 'clamp(2.35rem, 4.8vw, 3.9rem)',
              textWrap: 'balance',
            }}
          >
            {BRAND_INFO.name} — пространство полезных приложений
          </motion.h1>

          <motion.p
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="text-base sm:text-lg leading-[1.65] text-[#473E33] dark:text-[#B4A999] max-w-[58ch]"
          >
            Переключайтесь между вкладками ниже, чтобы изучить наши вышедшие
            приложения — «Хисн аль-Муслим» и «Знаток Исляма», а также узнать о
            проекте «Иснад», который сейчас находится в разработке.
          </motion.p>

          <motion.div
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-1"
          >
            <motion.a
              whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.015 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              href="#apps"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-semibold text-[#F4ECE0] dark:text-[#080706] bg-[#0B0A09] hover:bg-[#1F1C18] dark:bg-[#C6B698] dark:hover:bg-[#D4C5AA] transition-colors duration-200 shadow-[0_8px_22px_rgba(0,0,0,0.24)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.65)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0C0B] dark:focus-visible:ring-[#C6B698]"
            >
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg]"
                />
              )}
              <Layers className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
              <span className="relative z-10">Выбрать приложение</span>
            </motion.a>

            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              onClick={onOpenInstallModal}
              className="group theme-surface inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-medium text-[#0D0C0B] dark:text-[#EDE4D3] bg-[#EFE7D8] hover:bg-[#E2D6BF] dark:bg-[#12110E] dark:hover:bg-[#1D1B16] border border-[#3B3022]/18 dark:border-[#C6B698]/22 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0C0B] dark:focus-visible:ring-[#C6B698]"
            >
              <span>Скачать Хисн аль-Муслим</span>
              <ArrowDownRight className="w-4 h-4 text-[#6B573D] dark:text-[#C6B698] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.button>
          </motion.div>

          {/* Animated metrics row */}
          <motion.div
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="pt-6 mt-2 border-t border-[#3B3022]/14 dark:border-[#C6B698]/15 grid grid-cols-3 gap-4 sm:gap-10 w-full max-w-xl"
          >
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-0.5">
                <div className="font-display text-2xl sm:text-[30px] font-semibold text-[#090807] dark:text-[#EDE4D3] tabular-nums leading-tight">
                  <AnimatedMetricValue value={metric.value} />
                </div>
                <div className="text-xs sm:text-[13px] text-[#615445] dark:text-[#A89D90] leading-snug">
                  {metric.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
