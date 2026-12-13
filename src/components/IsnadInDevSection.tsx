import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  BookMarked,
  Clock,
  Hammer,
  MessageSquare,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND_INFO } from '../data/content';
import { AppId } from './Header';
import { Reveal } from './Reveal';
import { Tilt3D } from './Tilt3D';

interface IsnadInDevSectionProps {
  onSelectApp: (appId: AppId) => void;
}

export function IsnadInDevSection({ onSelectApp }: IsnadInDevSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div id="isnad" className="relative bg-transparent overflow-x-clip">
      <section className="relative pt-12 pb-16 sm:pt-18 sm:pb-24 overflow-hidden">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
          {/* Main teaser card */}
          <Reveal>
            <div className="theme-surface relative overflow-hidden rounded-[26px] sm:rounded-[34px] p-5 sm:p-10 lg:p-14 bg-[#F6EFE2]/90 dark:bg-[#191714]/95 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_22px_54px_-24px_rgba(32,25,17,0.22)] dark:shadow-[0_26px_60px_-24px_rgba(0,0,0,0.65)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5 min-w-0">
                  <div className="inline-flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-medium text-[#7A6142] dark:text-[#CBB694]">
                    <span>Приложение 03</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#E7D8BA] dark:bg-[#2A2319] text-[#7A5622] dark:text-[#DFB977]">
                      <Hammer className="w-3.5 h-3.5" />
                      В разработке
                    </span>
                  </div>

                  <h2
                    className="font-display text-3xl sm:text-[42px] font-semibold text-[#090807] dark:text-[#EDE4D3] leading-[1.12]"
                    style={{ textWrap: 'balance' }}
                  >
                    Иснад — библиотека хадисов в разработке
                  </h2>

                  <p className="text-base sm:text-lg leading-[1.65] text-[#473E33] dark:text-[#B4A999] max-w-[54ch]">
                    Мы готовим новое приложение для спокойного чтения и изучения
                    достоверных хадисов. Детали, скриншоты и ссылка на запуск
                    появятся после завершения разработки.
                  </p>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                    <motion.a
                      whileHover={
                        prefersReducedMotion ? undefined : { y: -2, scale: 1.01 }
                      }
                      whileTap={
                        prefersReducedMotion ? undefined : { scale: 0.97 }
                      }
                      href={BRAND_INFO.techChannelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-semibold text-[#F4ECE0] dark:text-[#080706] bg-[#0B0A09] hover:bg-[#1F1C18] dark:bg-[#C6B698] dark:hover:bg-[#D4C5AA] transition-colors duration-200 shadow-[0_8px_22px_rgba(0,0,0,0.24)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.65)] text-center"
                    >
                      <BellRing className="w-4 h-4 shrink-0" />
                      <span>Следить за выходом в Telegram</span>
                      <ArrowUpRight className="w-4 h-4 opacity-80 shrink-0" />
                    </motion.a>

                    <button
                      type="button"
                      onClick={() => onSelectApp('hisn')}
                      className="w-full sm:w-auto theme-surface inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm sm:text-[15px] font-medium text-[#0D0C0B] dark:text-[#EDE4D3] bg-[#DFD3BD]/90 hover:bg-[#D3C4A8] dark:bg-[#141310] dark:hover:bg-[#1F1C17] border border-[#3B3022]/16 dark:border-[#C6B698]/18 transition-colors cursor-pointer text-center"
                    >
                      <span>Открыть готовые проекты</span>
                      <ArrowRight className="w-4 h-4 text-[#6B573D] dark:text-[#C6B698] shrink-0" />
                    </button>
                  </div>
                </div>

                {/* Minimal teaser card without spoiling features */}
                <div className="lg:col-span-5 min-w-0">
                  <Tilt3D maxTilt={6}>
                    <div className="theme-surface rounded-[22px] sm:rounded-[24px] p-5 sm:p-7 bg-[#DFD3BD]/80 dark:bg-[#0B0A09]/95 border border-[#3B3022]/16 dark:border-[#C6B698]/18 space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#0B0A09] dark:bg-[#C6B698] text-[#F4ECE0] dark:text-[#080706] flex items-center justify-center shadow-sm shrink-0">
                          <BookMarked className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                        <span className="text-xs font-medium px-3 py-1 rounded-xl bg-[#D1C2A6] dark:bg-[#1B1813] text-[#6E4D1F] dark:text-[#DFB977] shrink-0">
                          Скоро релиз
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="font-display text-2xl font-semibold text-[#090807] dark:text-[#EDE4D3]">
                          Иснад
                        </h3>
                        <p className="text-sm text-[#554A3D] dark:text-[#A89D90] leading-relaxed">
                          Проект готовится к запуску. Сразу после выхода здесь
                          появятся описание возможностей, экраны и установка.
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#3B3022]/12 dark:border-[#C8B594]/14 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div className="rounded-xl p-3 bg-[#F6EFE2]/80 dark:bg-[#1B1814] border border-[#3B3022]/10 dark:border-[#C8B594]/12 min-w-0">
                          <p className="text-[#7A6142] dark:text-[#CBB694] font-medium">
                            Статус
                          </p>
                          <p className="mt-0.5 font-semibold text-[#191613] dark:text-[#F2ECE1]">
                            В разработке
                          </p>
                        </div>
                        <div className="rounded-xl p-3 bg-[#F6EFE2]/80 dark:bg-[#1B1814] border border-[#3B3022]/10 dark:border-[#C8B594]/12 min-w-0">
                          <p className="text-[#7A6142] dark:text-[#CBB694] font-medium">
                            Анонсы
                          </p>
                          <p className="mt-0.5 font-semibold text-[#191613] dark:text-[#F2ECE1] break-words">
                            Telegram-канал
                          </p>
                        </div>
                      </div>
                    </div>
                  </Tilt3D>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 3 brief status info cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            <Reveal delay={0.04} className="h-full">
              <Tilt3D maxTilt={6} scaleOnHover={1.016} glareRounded="rounded-2xl" className="h-full">
                <div className="theme-surface h-full rounded-2xl p-5 sm:p-6 bg-[#F6EFE2]/88 dark:bg-[#191714]/92 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_2px_6px_rgba(32,25,17,0.05),0_12px_26px_-12px_rgba(32,25,17,0.15),inset_0_1px_0_rgba(255,252,244,0.65)] dark:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,244,224,0.06)] space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EAE0CC] dark:bg-[#24201B] text-[#7A6142] dark:text-[#CBB694] flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#191613] dark:text-[#F2ECE1]">
                    Подготовка к запуску
                  </h3>
                  <p className="text-sm text-[#554A3D] dark:text-[#A89D90] leading-relaxed">
                    Оттачиваем удобство чтения, оформление и стабильность работы
                    перед открытым релизом.
                  </p>
                </div>
              </Tilt3D>
            </Reveal>

            <Reveal delay={0.08} className="h-full">
              <Tilt3D maxTilt={6} scaleOnHover={1.016} glareRounded="rounded-2xl" className="h-full">
                <div className="theme-surface h-full rounded-2xl p-5 sm:p-6 bg-[#F6EFE2]/88 dark:bg-[#191714]/92 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_2px_6px_rgba(32,25,17,0.05),0_12px_26px_-12px_rgba(32,25,17,0.15),inset_0_1px_0_rgba(255,252,244,0.65)] dark:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,244,224,0.06)] space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EAE0CC] dark:bg-[#24201B] text-[#7A6142] dark:text-[#CBB694] flex items-center justify-center">
                    <BellRing className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#191613] dark:text-[#F2ECE1]">
                    Новости о выходе
                  </h3>
                  <p className="text-sm text-[#554A3D] dark:text-[#A89D90] leading-relaxed">
                    Первыми о релизе узнают подписчики нашего канала{' '}
                    {BRAND_INFO.name}.
                  </p>
                </div>
              </Tilt3D>
            </Reveal>

            <Reveal delay={0.12} className="h-full">
              <Tilt3D maxTilt={6} scaleOnHover={1.016} glareRounded="rounded-2xl" className="h-full">
                <div className="theme-surface h-full rounded-2xl p-5 sm:p-6 bg-[#F6EFE2]/88 dark:bg-[#191714]/92 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_2px_6px_rgba(32,25,17,0.05),0_12px_26px_-12px_rgba(32,25,17,0.15),inset_0_1px_0_rgba(255,252,244,0.65)] dark:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,244,224,0.06)] space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EAE0CC] dark:bg-[#24201B] text-[#7A6142] dark:text-[#CBB694] flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#191613] dark:text-[#F2ECE1]">
                    Пожелания к проекту
                  </h3>
                  <p className="text-sm text-[#554A3D] dark:text-[#A89D90] leading-relaxed">
                    Идеи и предложения можно отправить в наш бот поддержки в
                    разделе каналов ниже.
                  </p>
                </div>
              </Tilt3D>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
