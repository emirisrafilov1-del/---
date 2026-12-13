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
import { Tilt3D } from './Tilt3D';

const ICON_MAP: Partial<Record<FeatureItem['iconName'], typeof Sunrise>> = {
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
    <section className="relative py-12 sm:py-20 bg-transparent">
      <div id="features" className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-10 sm:mb-14 space-y-3">
          <p className="text-xs sm:text-[13px] font-medium text-[#7A6142] dark:text-[#CBB694]">
            Приложение 01 · Хисн аль-Муслим
          </p>
          <h2
            className="font-display text-3xl sm:text-[40px] font-semibold text-[#191613] dark:text-[#F2ECE1] leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            Возможности «Хисн аль-Муслим»
          </h2>
          <p className="text-sm sm:text-base text-[#554A3D] dark:text-[#B4A999] leading-relaxed">
            Продуманный спутник для ежедневного зикра — дома, в дороге и после
            намаза.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {FEATURES.map((feature, index) => {
            const Icon = ICON_MAP[feature.iconName] ?? Sparkles;

            return (
              <Reveal key={feature.id} delay={index * 0.07} className="h-full">
                <Tilt3D
                  maxTilt={7}
                  scaleOnHover={1.018}
                  glareRounded="rounded-[24px]"
                  className="h-full"
                >
                  <article className="theme-surface group relative overflow-hidden h-full rounded-[24px] p-6 sm:p-7 bg-[#F6EFE2]/92 dark:bg-[#191714]/95 border border-[#3B3022]/15 dark:border-[#C8B594]/18 hover:border-[#3B3022]/32 dark:hover:border-[#C8B594]/38 shadow-[0_1px_2px_rgba(32,25,17,0.06),0_12px_28px_-12px_rgba(32,25,17,0.16),0_26px_50px_-22px_rgba(32,25,17,0.14),inset_0_1px_0_rgba(255,252,244,0.7)] hover:shadow-[0_4px_10px_rgba(32,25,17,0.08),0_20px_40px_-14px_rgba(32,25,17,0.24),0_34px_64px_-22px_rgba(32,25,17,0.18),inset_0_1px_0_rgba(255,252,244,0.85)] dark:shadow-[0_2px_6px_rgba(0,0,0,0.55),0_14px_34px_-12px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,244,224,0.08)] dark:hover:shadow-[0_6px_16px_rgba(0,0,0,0.65),0_22px_48px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,244,224,0.14)] flex flex-col justify-between gap-5 transition-colors duration-200">
                    {/* Soft hover glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[radial-gradient(circle,rgba(122,97,66,0.12)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(199,179,146,0.12)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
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
                          className="w-11 h-11 rounded-2xl bg-[#E7DAC2] dark:bg-[#27221C] border border-[#3B3022]/14 dark:border-[#C8B594]/20 flex items-center justify-center text-[#1D1915] dark:text-[#D5C3A5] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3"
                        >
                          <Icon className="w-5 h-5" />
                        </motion.div>
                        <span className="font-display text-lg font-medium text-[#8B7A63] dark:text-[#867967] tabular-nums transition-colors duration-200 group-hover:text-[#1D1915] dark:group-hover:text-[#D5C3A5]">
                          {feature.number}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-display text-2xl font-semibold text-[#191613] dark:text-[#F2ECE1] leading-snug">
                          {feature.title}
                        </h3>
                        <p className="text-sm leading-[1.65] text-[#52473A] dark:text-[#B4A999]">
                          {feature.description}
                        </p>
                      </div>
                    </div>

                    {/* Expanding hairline accent along bottom edge */}
                    <div
                      aria-hidden="true"
                      className="h-[2px] w-full rounded-full bg-gradient-to-r from-[#1D1915]/50 via-[#7A6142]/70 to-transparent dark:from-[#C7B392]/60 dark:via-[#9E8867]/65 dark:to-transparent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                    />
                  </article>
                </Tilt3D>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
