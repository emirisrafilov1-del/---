import { ArrowDownRight, ExternalLink, Globe } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { APP_LINKS } from '../data/content';
import { InteractivePhonePreview } from './InteractivePhonePreview';
import { Reveal } from './Reveal';
import { Tilt3D } from './Tilt3D';

interface HisnOverviewSectionProps {
  onOpenInstallModal: () => void;
}

export function HisnOverviewSection({
  onOpenInstallModal,
}: HisnOverviewSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hisn"
      className="relative pt-14 pb-8 sm:pt-20 sm:pb-12 overflow-hidden"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* Left: Detailed intro for Хисн аль-Муслим */}
        <Reveal className="lg:col-span-7 space-y-6">
          <div className="inline-flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-medium text-[#7A6142] dark:text-[#CBB694]">
            <span>Приложение 01</span>
            <span aria-hidden="true">·</span>
            <span>Крепость мусульманина</span>
            <span aria-hidden="true">·</span>
            <span>Доступно сейчас</span>
          </div>

          <h2
            className="font-display text-3xl sm:text-[42px] font-semibold text-[#191613] dark:text-[#F2ECE1] leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Хисн аль-Муслим — азкары, 146 дуа, ИИ-поиск и тасбих
          </h2>

          <p className="text-base sm:text-lg leading-[1.65] text-[#52473A] dark:text-[#B4A999] max-w-[58ch]">
            Продуманный ежедневный спутник для поминания Аллаха: автоматические
            утренние и вечерние азкары с трекером прогресса, полная коллекция
            из 146 достоверных дуа в 125 главах с огласовками, умный ИИ-поиск
            по ситуации, фокус-чтение, озвучка и быстрый тасбих.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <Tilt3D maxTilt={5} scaleOnHover={1.02} glareRounded="rounded-2xl">
              <div className="theme-surface h-full rounded-2xl p-3.5 bg-[#F6EFE2]/92 dark:bg-[#191714]/94 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_2px_6px_rgba(32,25,17,0.05),0_10px_24px_-12px_rgba(32,25,17,0.14),inset_0_1px_0_rgba(255,252,244,0.65)] dark:shadow-[0_10px_24px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,244,224,0.06)]">
                <p className="font-display text-2xl font-semibold text-[#191613] dark:text-[#F2ECE1] tabular-nums">
                  146 дуа
                </p>
                <p className="text-xs text-[#615445] dark:text-[#A89D90]">
                  и 125 глав на все случаи жизни
                </p>
              </div>
            </Tilt3D>
            <Tilt3D maxTilt={5} scaleOnHover={1.02} glareRounded="rounded-2xl">
              <div className="theme-surface h-full rounded-2xl p-3.5 bg-[#F6EFE2]/92 dark:bg-[#191714]/94 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_2px_6px_rgba(32,25,17,0.05),0_10px_24px_-12px_rgba(32,25,17,0.14),inset_0_1px_0_rgba(255,252,244,0.65)] dark:shadow-[0_10px_24px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,244,224,0.06)]">
                <p className="font-display text-2xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                  ИИ и тасбих
                </p>
                <p className="text-xs text-[#615445] dark:text-[#A89D90]">
                  подбор дуа, озвучка и круги 33·33·33+1
                </p>
              </div>
            </Tilt3D>
            <Tilt3D maxTilt={5} scaleOnHover={1.02} glareRounded="rounded-2xl">
              <div className="theme-surface h-full rounded-2xl p-3.5 bg-[#F6EFE2]/92 dark:bg-[#191714]/94 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_2px_6px_rgba(32,25,17,0.05),0_10px_24px_-12px_rgba(32,25,17,0.14),inset_0_1px_0_rgba(255,252,244,0.65)] dark:shadow-[0_10px_24px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,244,224,0.06)]">
                <p className="font-display text-2xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                  3 платформы
                </p>
                <p className="text-xs text-[#615445] dark:text-[#A89D90]">
                  iPhone / iPad, Android (APK), Windows
                </p>
              </div>
            </Tilt3D>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <motion.a
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              href={APP_LINKS.webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors shadow-[0_8px_22px_rgba(25,22,19,0.22)] whitespace-nowrap"
            >
              <Globe className="w-4 h-4" />
              <span>Открыть Хисн аль-Муслим</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </motion.a>

            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              onClick={onOpenInstallModal}
              className="group theme-surface inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-medium text-[#191613] dark:text-[#F2ECE1] bg-[#F6EFE2] hover:bg-[#EAE0CD] dark:bg-[#191714] dark:hover:bg-[#24201B] border border-[#3B3022]/16 dark:border-[#C8B594]/22 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Инструкция по установке</span>
              <ArrowDownRight className="w-4 h-4 text-[#7A6142] dark:text-[#CBB694] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.button>
          </div>
        </Reveal>

        {/* Right: Theme-reactive 1-to-1 Phone Screen */}
        <Reveal delay={0.08} className="lg:col-span-5 flex flex-col items-center relative">
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.09, 1], opacity: [0.55, 0.88, 0.55] }
            }
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-10 top-10 bottom-10 rounded-full bg-[#D9C6A8]/45 dark:bg-[#8E6232]/22 blur-3xl -z-10"
          />

          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -6, 0] }
            }
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full"
          >
            <InteractivePhonePreview />
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
