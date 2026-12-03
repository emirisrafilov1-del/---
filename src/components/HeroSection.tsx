import { useEffect, useState } from 'react';
import { ArrowDownRight, Play } from 'lucide-react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { APP_LINKS, HERO_METRICS } from '../data/content';
import { PhoneMockup } from './PhoneMockup';

interface HeroSectionProps {
  onOpenInstallModal: () => void;
}

function AnimatedMetricValue({ value }: { value: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    // Handle "25 / 20" or plain integer like "146"
    const parts = value.match(/^(\d+)(?:\s*\/\s*(\d+))?$/);
    if (!parts) {
      setDisplay(value);
      return;
    }

    const firstTarget = parseInt(parts[1], 10);
    const secondTarget = parts[2] ? parseInt(parts[2], 10) : null;

    const controls = animate(0, 1, {
      duration: 1.25,
      delay: 0.25,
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
  }, [value, prefersReducedMotion]);

  return <span>{display}</span>;
}

export function HeroSection({ onOpenInstallModal }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  // Subtle 3D interactive tilt on the Hero smartphone
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(mouseY, { stiffness: 160, damping: 22 });
  const rotateY = useSpring(mouseX, { stiffness: 160, damping: 22 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width - 0.5;
    const yPct = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct * 10);
    mouseY.set(-yPct * 10);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.09,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.62, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Subtle warm ambient radial aura with gentle breathing motion */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.7, 1, 0.7],
              }
        }
        transition={{
          duration: 8.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -top-24 right-[-10%] w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(124,84,38,0.13)_0%,rgba(247,243,235,0)_70%)] dark:bg-[radial-gradient(circle,rgba(200,148,86,0.14)_0%,rgba(22,20,18,0)_70%)]"
      />

      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left column: Staggered Copy & CTAs */}
        <motion.div
          variants={prefersReducedMotion ? undefined : containerVariants}
          initial={prefersReducedMotion ? undefined : 'hidden'}
          animate={prefersReducedMotion ? undefined : 'visible'}
          className="lg:col-span-7 space-y-6"
        >
          <motion.div
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-medium text-[#7C5426] dark:text-[#D4A36A]"
          >
            <span>Сборник достоверных поминаний</span>
            <span aria-hidden="true">·</span>
            <span>Коран и Сунна</span>
          </motion.div>

          <motion.h1
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="font-display font-semibold text-[#1F1914] dark:text-[#F3EDE2] leading-[1.08] tracking-[-0.015em]"
            style={{
              fontSize: 'clamp(2.25rem, 4.3vw, 3.65rem)',
              textWrap: 'balance',
            }}
          >
            Хисн аль-Муслим — Крепость мусульманина нового поколения
          </motion.h1>

          <motion.p
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="text-base sm:text-lg leading-[1.65] text-[#5C5146] dark:text-[#BDB2A4] max-w-[60ch]"
          >
            Утренние и вечерние азкары, 146 достоверных дуа с огласовками и
            переводом, умный ИИ-поиск и удобный тасбих в одном месте.
          </motion.p>

          <motion.div
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="flex flex-wrap items-center gap-3.5 pt-1"
          >
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.015 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              onClick={onOpenInstallModal}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-medium text-[#FFFBF5] bg-[#7C5426] hover:bg-[#67441D] dark:bg-[#96652E] dark:hover:bg-[#A67237] transition-colors duration-200 shadow-[0_8px_22px_rgba(124,84,38,0.26)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.48)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5426] dark:focus-visible:ring-[#C89456]"
            >
              {/* Subtle animated shimmer sweep across primary button */}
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
              <Play className="relative z-10 w-4 h-4 fill-current transition-transform duration-200 group-hover:scale-110" />
              <span className="relative z-10">Запустить / Скачать</span>
            </motion.button>

            <motion.a
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              href="#features"
              className="group theme-surface inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-medium text-[#1F1914] dark:text-[#F3EDE2] bg-[#FCF9F2] hover:bg-[#EFE9DD] dark:bg-[#211D19] dark:hover:bg-[#2B2520] border border-[#7C5426]/18 dark:border-[#C89456]/22 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5426] dark:focus-visible:ring-[#C89456]"
            >
              <span>Узнать больше</span>
              <ArrowDownRight className="w-4 h-4 text-[#7C5426] dark:text-[#D4A36A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.a>
          </motion.div>

          {/* Animated metrics row */}
          <motion.div
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="pt-5 mt-2 border-t border-[#7C5426]/12 dark:border-[#C89456]/15 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl"
          >
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-0.5">
                <div className="font-display text-2xl sm:text-[28px] font-semibold text-[#1F1914] dark:text-[#F3EDE2] tabular-nums leading-tight">
                  <AnimatedMetricValue value={metric.value} />
                </div>
                <div className="text-xs sm:text-[13px] text-[#665B50] dark:text-[#A89D90] leading-snug">
                  {metric.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right column: Gently levitating + 3D mouse-tilting Phone mockup */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 28, scale: 0.95 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ perspective: 1000 }}
          className="lg:col-span-5 flex flex-col items-center relative"
        >
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.09, 1], opacity: [0.6, 0.92, 0.6] }
            }
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-10 top-10 bottom-10 rounded-full bg-[#D9C6A8]/45 dark:bg-[#8E6232]/22 blur-3xl -z-10"
          />

          <motion.div
            style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -10, 0] }
            }
            transition={{
              y: {
                duration: 5.2,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }}
            className="w-full"
          >
            <PhoneMockup
              imageSrc={APP_LINKS.heroScreenshot}
              alt="Главный экран приложения Хисн аль-Муслим"
              title="Главный экран"
              priority
              enableSheen
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
