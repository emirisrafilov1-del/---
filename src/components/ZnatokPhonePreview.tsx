import {
  Award,
  BookOpen,
  Check,
  Compass,
  Flame,
  Gift,
  RotateCcw,
  Shield,
  Sparkles,
  Trophy,
  UserRound,
  Zap,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Tilt3D } from './Tilt3D';

export function ZnatokPhonePreview() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[330px] sm:max-w-[346px] select-none">
      <Tilt3D
        maxTilt={7}
        scaleOnHover={1.015}
        glareRounded="rounded-[44px]"
      >
        <div
          aria-label="Экран пути обучения в стиле Duolingo в приложении Знаток Исляма"
          className="theme-surface relative rounded-[44px] p-[9px] bg-[#E5DEC9] dark:bg-[#231E18] border border-[#3B3022]/18 dark:border-[#C8B594]/24 shadow-[0_2px_6px_rgba(32,25,17,0.08),0_20px_42px_-14px_rgba(32,25,17,0.24),0_38px_76px_-20px_rgba(32,25,17,0.28),inset_0_1px_0_rgba(255,252,246,0.75)] dark:shadow-[0_4px_10px_rgba(0,0,0,0.6),0_28px_64px_-14px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,244,224,0.12)]"
        >
          {/* App screen matching Знаток Исляма Duolingo-style path in Light & Dark theme */}
          <div className="theme-surface relative rounded-[35px] overflow-hidden bg-[#EDE0C8] dark:bg-[#16110C] text-[#1D1712] dark:text-[#F4ECDD] border border-[#7C5426]/12 dark:border-[#C89456]/16 flex flex-col">
            {/* Compact Status Bar */}
            <div className="px-5 pt-2.5 pb-1 flex items-center justify-between text-[9px] font-bold opacity-65">
              <span>9:41</span>
              <div className="w-16 h-3.5 rounded-full bg-[#1D1712]/12 dark:bg-[#F4ECDD]/12" />
              <span>100%</span>
            </div>

            {/* Top Duolingo-style Stat Bar (Streak, XP, Shields) */}
            <div className="px-3.5 pt-1.5 pb-2 flex items-center justify-between gap-1.5 border-b border-[#8A6024]/12 dark:border-[#C6934B]/14">
              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-[#F7F1E4] dark:bg-[#241D15] border border-[#8A6024]/18 dark:border-[#C6934B]/22">
                <Flame className="w-3 h-3 text-[#C86B28] dark:text-[#F09A55]" />
                <span className="text-[10px] font-extrabold tabular-nums">7</span>
              </div>

              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-[#F7F1E4] dark:bg-[#241D15] border border-[#8A6024]/18 dark:border-[#C6934B]/22">
                <Zap className="w-3 h-3 text-[#9B6B1E] dark:text-[#E2B25E]" />
                <span className="text-[10px] font-extrabold tabular-nums">180 XP</span>
              </div>

              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-[#F7F1E4] dark:bg-[#241D15] border border-[#8A6024]/18 dark:border-[#C6934B]/22">
                <Shield className="w-3 h-3 text-[#4F7840] dark:text-[#86BF70]" />
                <span className="text-[10px] font-extrabold tabular-nums">2</span>
              </div>

              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-[#8A6024]/12 dark:bg-[#C6934B]/18 text-[9.5px] font-bold text-[#7A531C] dark:text-[#DFB46C]">
                <Trophy className="w-3 h-3" />
                <span>Лига 2/7</span>
              </div>
            </div>

            {/* Duolingo-style Unit Header Card */}
            <div className="px-3.5 pt-2.5">
              <div className="rounded-[20px] p-3 bg-gradient-to-br from-[#8F6426] to-[#6E4A18] dark:from-[#9F702D] dark:to-[#76501B] text-[#FFFBF2] shadow-[0_4px_0_rgba(88,58,18,0.65)] dark:shadow-[0_4px_0_rgba(58,38,10,0.8)]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-[#F7E7C6]/85">
                      Раздел 1 из 30 · Путь обучения
                    </p>
                    <p className="font-display text-[16px] font-bold leading-tight mt-0.5">
                      Вера и единобожие
                    </p>
                  </div>
                  <span
                    lang="ar"
                    dir="rtl"
                    className="font-arabic text-[12px] text-[#F9EBD0]/90 shrink-0"
                  >
                    الإيمان والتوحيد
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-black/20 overflow-hidden">
                    <div className="h-full w-[42%] rounded-full bg-[#FFF4DC]" />
                  </div>
                  <span className="text-[9px] font-bold tabular-nums text-[#FFF4DC]">
                    2 / 5
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-black/20 text-[8px] font-bold text-[#FFF4DC]">
                    Тексты
                  </span>
                </div>
              </div>
            </div>

            {/* Winding Duolingo-Style Lesson Path */}
            <div className="relative px-4 py-4 flex flex-col items-center gap-3.5">
              {/* Subtle winding SVG trail behind nodes */}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 230"
                className="pointer-events-none absolute inset-x-8 top-6 bottom-6 w-[calc(100%-4rem)] h-[calc(100%-3rem)] text-[#8A6024]/25 dark:text-[#C6934B]/22"
                fill="none"
              >
                <path
                  d="M 85 20 C 145 35, 160 65, 145 92 C 128 122, 65 130, 75 162 C 82 186, 115 198, 115 215"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
              </svg>

              {/* Node 1: Completed Lesson (Shifted Left) */}
              <div className="relative -translate-x-7 flex flex-col items-center">
                <div className="w-[54px] h-[50px] rounded-full bg-[#5A8746] dark:bg-[#6A9B54] text-[#FFFDF7] flex items-center justify-center shadow-[0_5px_0_#3F6230] dark:shadow-[0_5px_0_#3A592C] border-2 border-[#FFF9EC]/40">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <span className="mt-1.5 text-[9.5px] font-bold text-[#5A4C3C] dark:text-[#C5B7A3]">
                  Урок 1 · Пройден
                </span>
              </div>

              {/* Node 2: Active Lesson with Floating "НАЧАТЬ" Bubble & SVG Halo Ring (Shifted Right) */}
              <div className="relative translate-x-8 flex flex-col items-center pt-3">
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, -3, 0] }
                  }
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="mb-1.5 px-2.5 py-0.5 rounded-xl bg-[#FFFBF2] dark:bg-[#2B2218] border border-[#8A6024]/35 dark:border-[#D4A359]/45 text-[9px] font-black uppercase tracking-wider text-[#8A6024] dark:text-[#E5B869] shadow-sm"
                >
                  НАЧАТЬ
                </motion.div>

                <div className="relative flex items-center justify-center">
                  {/* Circular SVG progress halo */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 80 80"
                    className="absolute -inset-2.5 w-[78px] h-[74px] pointer-events-none"
                  >
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      fill="none"
                      stroke="currentColor"
                      className="text-[#8A6024]/20 dark:text-[#C6934B]/20"
                      strokeWidth="4"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      fill="none"
                      stroke="currentColor"
                      className="text-[#9B6B1E] dark:text-[#E2B25E]"
                      strokeWidth="4"
                      strokeDasharray="135 220"
                      strokeLinecap="round"
                      transform="rotate(-90 40 40)"
                    />
                  </svg>

                  <div className="relative w-[58px] h-[54px] rounded-full bg-gradient-to-b from-[#B47F30] to-[#8C5F1E] dark:from-[#D19D4C] dark:to-[#9F7028] text-[#FFFBF2] dark:text-[#16110C] flex items-center justify-center shadow-[0_5px_0_#634110] dark:shadow-[0_5px_0_#6B4813] border-2 border-[#FFF8E8]/50">
                    <BookOpen className="w-6 h-6" />
                  </div>
                </div>
                <span className="mt-2 text-[10px] font-extrabold text-[#1D1712] dark:text-[#F4ECDD]">
                  Урок 2 · Столпы имана
                </span>
              </div>

              {/* Node 3: Сундук знаний (Shifted Left) */}
              <div className="relative -translate-x-8 flex flex-col items-center">
                <div className="w-[52px] h-[48px] rounded-2xl bg-[#F4E7CE] dark:bg-[#292118] text-[#8A6024] dark:text-[#DFB46C] border-2 border-[#8A6024]/28 dark:border-[#C6934B]/32 shadow-[0_4px_0_#D5C19B] dark:shadow-[0_4px_0_#100C08] flex items-center justify-center">
                  <Gift className="w-5 h-5" />
                </div>
                <span className="mt-1.5 text-[9.5px] font-bold text-[#6A5A48] dark:text-[#A99B88]">
                  Сундук знаний · +30 XP
                </span>
              </div>

              {/* Node 4: Итог раздела (Centered) */}
              <div className="relative translate-x-2 flex flex-col items-center opacity-80">
                <div className="w-[50px] h-[46px] rounded-full bg-[#E3D4B7] dark:bg-[#221C15] text-[#7D6D5B] dark:text-[#988977] border-2 border-[#8A6024]/18 dark:border-[#C6934B]/20 shadow-[0_4px_0_#CBB997] dark:shadow-[0_4px_0_#100C08] flex items-center justify-center">
                  <Trophy className="w-5 h-5" />
                </div>
                <span className="mt-1.5 text-[9px] font-semibold text-[#7A6A58] dark:text-[#988977]">
                  Итог раздела
                </span>
              </div>
            </div>

            {/* Bottom 5-Tab Navigation Dock matching Знаток Исляма */}
            <div className="px-2.5 pb-2.5 pt-1">
              <div className="rounded-[20px] px-1.5 py-1.5 bg-[#F7F1E4]/95 dark:bg-[#221B14]/95 border border-[#8A6024]/18 dark:border-[#C6934B]/20 grid grid-cols-5 gap-0.5 text-center">
                <div className="rounded-xl py-1 bg-[#EDE0C8] dark:bg-[#2E241A] text-[#8A6024] dark:text-[#D4A359] flex flex-col items-center gap-0.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="text-[8px] font-bold">Обучение</span>
                </div>
                <div className="py-1 text-[#70604E] dark:text-[#9E907E] flex flex-col items-center gap-0.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span className="text-[8px] font-semibold">Тренировка</span>
                </div>
                <div className="py-1 text-[#70604E] dark:text-[#9E907E] flex flex-col items-center gap-0.5">
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="text-[8px] font-semibold">Повтор</span>
                </div>
                <div className="py-1 text-[#70604E] dark:text-[#9E907E] flex flex-col items-center gap-0.5">
                  <Award className="w-3.5 h-3.5" />
                  <span className="text-[8px] font-semibold">Задания</span>
                </div>
                <div className="py-1 text-[#70604E] dark:text-[#9E907E] flex flex-col items-center gap-0.5">
                  <UserRound className="w-3.5 h-3.5" />
                  <span className="text-[8px] font-semibold">Профиль</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Tilt3D>
    </div>
  );
}
