import {
  BellRing,
  BookOpenText,
  CircleDot,
  Headphones,
  Sparkles,
  Sunrise,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { FEATURES, FeatureItem } from '../data/content';
import { Reveal } from './Reveal';

const ICON_MAP: Record<FeatureItem['iconName'], typeof Sunrise> = {
  sunrise: Sunrise,
  sparkles: Sparkles,
  book: BookOpenText,
  headphones: Headphones,
  compass: CircleDot,
  bell: BellRing,
};

export function FeaturesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="theme-surface relative py-16 sm:py-24 bg-[#EFE9DD]/55 dark:bg-[#1B1815]/75 border-y border-[#7C5426]/10 dark:border-[#C89456]/12"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-10 sm:mb-14 space-y-3">
          <p className="text-xs sm:text-[13px] font-medium text-[#7C5426] dark:text-[#D4A36A]">
            Ключевые возможности
          </p>
          <h2
            className="font-display text-3xl sm:text-[40px] font-semibold text-[#1F1914] dark:text-[#F3EDE2] leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            Продуманный спутник для ежедневного зикра
          </h2>
          <p className="text-sm sm:text-base text-[#665B50] dark:text-[#B4A99B] leading-relaxed">
            Каждая деталь интерфейса создана для спокойного и сосредоточенного
            чтения — дома, в дороге и после намаза.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {FEATURES.map((feature, index) => {
            const Icon = ICON_MAP[feature.iconName];

            return (
              <Reveal key={feature.id} delay={index * 0.07}>
                <motion.article
                  whileHover={
                    prefersReducedMotion ? undefined : { y: -6, scale: 1.01 }
                  }
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="theme-surface group relative overflow-hidden h-full rounded-[24px] p-6 sm:p-7 bg-[#FCF9F2] dark:bg-[#211D19] border border-[#7C5426]/14 dark:border-[#C89456]/16 hover:border-[#7C5426]/34 dark:hover:border-[#C89456]/38 shadow-[0_8px_24px_-12px_rgba(74,50,22,0.09)] hover:shadow-[0_18px_36px_-14px_rgba(124,84,38,0.18)] dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.45)] flex flex-col justify-between gap-5"
                >
                  {/* Soft hover glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[radial-gradient(circle,rgba(124,84,38,0.11)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(200,148,86,0.14)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div className="relative space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <motion.div
                        whileHover={
                          prefersReducedMotion
                            ? undefined
                            : { rotate: [0, -8, 6, 0], scale: 1.08 }
                        }
                        transition={{ duration: 0.45 }}
                        className="w-11 h-11 rounded-2xl bg-[#EFE9DD] dark:bg-[#2C251F] border border-[#7C5426]/12 dark:border-[#C89456]/20 flex items-center justify-center text-[#7C5426] dark:text-[#D4A36A] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3"
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      <span className="font-display text-lg font-medium text-[#9B8B7A] dark:text-[#7F7264] tabular-nums transition-colors duration-200 group-hover:text-[#7C5426] dark:group-hover:text-[#D4A36A]">
                        {feature.number}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-semibold text-[#1F1914] dark:text-[#F3EDE2] leading-snug">
                        {feature.title}
                      </h3>
                      <p className="text-sm leading-[1.65] text-[#5C5146] dark:text-[#B4A99B]">
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  {/* Expanding hairline accent along bottom edge */}
                  <div
                    aria-hidden="true"
                    className="h-[2px] w-full rounded-full bg-gradient-to-r from-[#7C5426]/50 via-[#A9753B]/70 to-transparent dark:from-[#D4A36A]/60 dark:via-[#C89456]/70 dark:to-transparent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  />
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
