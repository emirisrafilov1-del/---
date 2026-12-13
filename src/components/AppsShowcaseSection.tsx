import { BookMarked, BookOpen, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_INFO } from '../data/content';
import { AppId } from './Header';
import { Reveal } from './Reveal';

interface AppsShowcaseSectionProps {
  activeApp: AppId;
  onSelectApp: (appId: AppId) => void;
}

export function AppsShowcaseSection({
  activeApp,
  onSelectApp,
}: AppsShowcaseSectionProps) {
  return (
    <section
      id="apps"
      className="theme-surface relative py-10 sm:py-12 bg-[#D1C3AA]/50 dark:bg-[#0A0908]/85 border-y border-[#3B3022]/16 dark:border-[#C6B698]/14"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 flex flex-col items-center text-center gap-6">
        <Reveal className="max-w-xl space-y-2">
          <p className="text-xs sm:text-[13px] font-medium text-[#6B573D] dark:text-[#C6B698]">
            Приложения · {BRAND_INFO.name}
          </p>
          <h2
            className="font-display text-2xl sm:text-[34px] font-semibold text-[#090807] dark:text-[#EDE4D3] leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            Выберите приложение
          </h2>
        </Reveal>

        {/* Compact Segmented Pill Switcher */}
        <Reveal delay={0.05} className="w-full max-w-[1080px]">
          <div
            role="tablist"
            aria-label="Вкладки приложений"
            className="theme-surface w-full grid grid-cols-1 md:grid-cols-3 gap-1.5 p-2 rounded-[22px] sm:rounded-[26px] bg-[#D8CBB3]/90 dark:bg-[#0C0B09]/92 backdrop-blur-md border border-[#3B3022]/16 dark:border-[#C6B698]/18 shadow-[0_2px_6px_rgba(32,25,17,0.06),0_14px_34px_-14px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,252,244,0.5)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,244,224,0.06)]"
          >
            {/* Tab 1: Хисн аль-Муслим */}
            <motion.button
              type="button"
              role="tab"
              whileTap={{ scale: 0.985 }}
              aria-selected={activeApp === 'hisn'}
              aria-controls="panel-hisn"
              id="tab-hisn"
              onClick={() => onSelectApp('hisn')}
              className={`relative px-4 sm:px-5 py-3.5 sm:py-4 rounded-[16px] sm:rounded-[20px] text-left transition-colors duration-200 cursor-pointer flex items-center gap-3 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0C0B] dark:focus-visible:ring-[#C6B698] ${
                activeApp === 'hisn'
                  ? 'text-[#F4ECE0] dark:text-[#080706]'
                  : 'text-[#473E33] dark:text-[#B4A999] hover:text-[#090807] dark:hover:text-[#EDE4D3]'
              }`}
            >
              {activeApp === 'hisn' && (
                <motion.span
                  layoutId="app-switcher-pill"
                  transition={{ type: 'spring', stiffness: 410, damping: 32, mass: 0.78 }}
                  className="absolute inset-0 rounded-[16px] sm:rounded-[20px] bg-[#0B0A09] dark:bg-[#C6B698] shadow-[0_8px_20px_-6px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.16)] dark:shadow-[0_8px_22px_-6px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.45)]"
                />
              )}

              <span
                className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  activeApp === 'hisn'
                    ? 'bg-[#F4ECE0]/12 dark:bg-[#080706]/12'
                    : 'bg-[#C9BA9E] dark:bg-[#191713]'
                }`}
              >
                <BookOpen className="w-5 h-5" />
              </span>

              <span className="relative z-10 min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm sm:text-[15px] truncate">
                    Хисн аль-Муслим
                  </span>
                  <span
                    className={`text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-lg shrink-0 ${
                      activeApp === 'hisn'
                        ? 'bg-[#F4ECE0]/15 dark:bg-[#080706]/15 text-[#F4ECE0] dark:text-[#080706]'
                        : 'bg-[#C9BA9E]/80 dark:bg-[#1E1B16] text-[#354E20] dark:text-[#A8D17B]'
                    }`}
                  >
                    Доступно
                  </span>
                </span>
                <span
                  className={`block text-[11px] sm:text-xs truncate mt-0.5 ${
                    activeApp === 'hisn'
                      ? 'text-[#F4ECE0]/80 dark:text-[#080706]/80'
                      : 'text-[#5D5142] dark:text-[#968A7B]'
                  }`}
                >
                  Азкары, 146 дуа, тасбих · iOS, Android, Windows
                </span>
              </span>
            </motion.button>

            {/* Tab 2: Знаток Исляма */}
            <motion.button
              type="button"
              role="tab"
              whileTap={{ scale: 0.985 }}
              aria-selected={activeApp === 'znatok'}
              aria-controls="panel-znatok"
              id="tab-znatok"
              onClick={() => onSelectApp('znatok')}
              className={`relative px-4 sm:px-5 py-3.5 sm:py-4 rounded-[16px] sm:rounded-[20px] text-left transition-colors duration-200 cursor-pointer flex items-center gap-3 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0C0B] dark:focus-visible:ring-[#C6B698] ${
                activeApp === 'znatok'
                  ? 'text-[#F4ECE0] dark:text-[#080706]'
                  : 'text-[#473E33] dark:text-[#B4A999] hover:text-[#090807] dark:hover:text-[#EDE4D3]'
              }`}
            >
              {activeApp === 'znatok' && (
                <motion.span
                  layoutId="app-switcher-pill"
                  transition={{ type: 'spring', stiffness: 410, damping: 32, mass: 0.78 }}
                  className="absolute inset-0 rounded-[16px] sm:rounded-[20px] bg-[#0B0A09] dark:bg-[#C6B698] shadow-[0_8px_20px_-6px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.16)] dark:shadow-[0_8px_22px_-6px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.45)]"
                />
              )}

              <span
                className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  activeApp === 'znatok'
                    ? 'bg-[#F4ECE0]/12 dark:bg-[#080706]/12'
                    : 'bg-[#C9BA9E] dark:bg-[#191713]'
                }`}
              >
                <GraduationCap className="w-5 h-5" />
              </span>

              <span className="relative z-10 min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm sm:text-[15px] truncate">
                    Знаток Исляма
                  </span>
                  <span
                    className={`text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-lg shrink-0 ${
                      activeApp === 'znatok'
                        ? 'bg-[#F4ECE0]/15 dark:bg-[#080706]/15 text-[#F4ECE0] dark:text-[#080706]'
                        : 'bg-[#C9BA9E]/80 dark:bg-[#1E1B16] text-[#354E20] dark:text-[#A8D17B]'
                    }`}
                  >
                    Вышло
                  </span>
                </span>
                <span
                  className={`block text-[11px] sm:text-xs truncate mt-0.5 ${
                    activeApp === 'znatok'
                      ? 'text-[#F4ECE0]/80 dark:text-[#080706]/80'
                      : 'text-[#5D5142] dark:text-[#968A7B]'
                  }`}
                >
                  В стиле Duolingo · уроки, викторины, Коран и хадисы
                </span>
              </span>
            </motion.button>

            {/* Tab 3: Иснад */}
            <motion.button
              type="button"
              role="tab"
              whileTap={{ scale: 0.985 }}
              aria-selected={activeApp === 'isnad'}
              aria-controls="panel-isnad"
              id="tab-isnad"
              onClick={() => onSelectApp('isnad')}
              className={`relative px-4 sm:px-5 py-3.5 sm:py-4 rounded-[16px] sm:rounded-[20px] text-left transition-colors duration-200 cursor-pointer flex items-center gap-3 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0C0B] dark:focus-visible:ring-[#C6B698] ${
                activeApp === 'isnad'
                  ? 'text-[#F4ECE0] dark:text-[#080706]'
                  : 'text-[#473E33] dark:text-[#B4A999] hover:text-[#090807] dark:hover:text-[#EDE4D3]'
              }`}
            >
              {activeApp === 'isnad' && (
                <motion.span
                  layoutId="app-switcher-pill"
                  transition={{ type: 'spring', stiffness: 410, damping: 32, mass: 0.78 }}
                  className="absolute inset-0 rounded-[16px] sm:rounded-[20px] bg-[#0B0A09] dark:bg-[#C6B698] shadow-[0_8px_20px_-6px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.16)] dark:shadow-[0_8px_22px_-6px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.45)]"
                />
              )}

              <span
                className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  activeApp === 'isnad'
                    ? 'bg-[#F4ECE0]/12 dark:bg-[#080706]/12'
                    : 'bg-[#C9BA9E] dark:bg-[#191713]'
                }`}
              >
                <BookMarked className="w-5 h-5" />
              </span>

              <span className="relative z-10 min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm sm:text-[15px] truncate">
                    Иснад
                  </span>
                  <span
                    className={`text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-lg shrink-0 ${
                      activeApp === 'isnad'
                        ? 'bg-[#F4ECE0]/15 dark:bg-[#080706]/15 text-[#F4ECE0] dark:text-[#080706]'
                        : 'bg-[#C9BA9E]/80 dark:bg-[#1E1B16] text-[#6E4D1F] dark:text-[#DFB977]'
                    }`}
                  >
                    В разработке
                  </span>
                </span>
                <span
                  className={`block text-[11px] sm:text-xs truncate mt-0.5 ${
                    activeApp === 'isnad'
                      ? 'text-[#F7F1E5]/80 dark:text-[#141210]/80'
                      : 'text-[#6A5C4C] dark:text-[#968A7B]'
                  }`}
                >
                  Новое приложение о хадисах · скоро релиз
                </span>
              </span>
            </motion.button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
