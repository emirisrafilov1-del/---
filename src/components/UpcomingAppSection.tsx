import { useState } from 'react';
import {
  ArrowDownRight,
  BookOpenText,
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Monitor,
  MoreVertical,
  PlusSquare,
  Share,
  Smartphone,
  Sparkles,
  TabletSmartphone,
  Trophy,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  FeatureItem,
  IOS_INSTALL_STEPS,
  WINDOWS_INSTALL_STEPS,
  ZNATOK_ANDROID_INSTALL_STEPS,
  ZNATOK_COURSE_TOPICS,
  ZNATOK_FEATURES,
  ZNATOK_LINKS,
  ZNATOK_QUIZ_TOPICS,
} from '../data/content';
import { InstallPlatform } from './InstallModal';
import { Reveal } from './Reveal';
import { Tilt3D } from './Tilt3D';
import { ZnatokInterfaceGallery } from './ZnatokInterfaceGallery';
import { ZnatokPhonePreview } from './ZnatokPhonePreview';

interface UpcomingAppSectionProps {
  onOpenInstallModal: () => void;
}

const ZNATOK_ICON_MAP: Record<FeatureItem['iconName'], typeof GraduationCap> = {
  graduation: GraduationCap,
  sparkles: Sparkles,
  book: BookOpenText,
  layers: Layers,
  trophy: Trophy,
  smartphone: Smartphone,
  sunrise: Sparkles,
  headphones: Sparkles,
  compass: Sparkles,
  bell: Sparkles,
};

export function UpcomingAppSection({
  onOpenInstallModal,
}: UpcomingAppSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activePlatform, setActivePlatform] = useState<InstallPlatform>('ios');
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(ZNATOK_LINKS.webAppUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div id="znatok" className="relative bg-transparent">
      {/* 1. Overview Section + Winding Duolingo-Style Path Phone Preview */}
      <section className="relative pt-14 pb-8 sm:pt-20 sm:pb-12 overflow-hidden">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-medium text-[#7A6142] dark:text-[#CBB694]">
              <span>Приложение 02</span>
              <span aria-hidden="true">·</span>
              <span>В стиле Duolingo</span>
              <span aria-hidden="true">·</span>
              <span>Доступно сейчас</span>
            </div>

            <h2
              className="font-display text-3xl sm:text-[42px] font-semibold text-[#191613] dark:text-[#F2ECE1] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Знаток Исляма — уроки как в Duolingo, викторины, Коран и хадисы
            </h2>

            <p className="text-base sm:text-lg leading-[1.65] text-[#52473A] dark:text-[#B4A999] max-w-[58ch]">
              Образовательное веб-приложение в формате Duolingo: проходите
              пошаговые уроки как в Duolingo по 30 разделам исламских знаний,
              открывайте сундуки с бонусным XP, поддерживайте серию дней,
              решайте викторины и изучайте Коран и достоверные хадисы из
              проверенных источников.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <Tilt3D maxTilt={5} scaleOnHover={1.02} glareRounded="rounded-2xl">
                <div className="theme-surface h-full rounded-2xl p-3.5 bg-[#F6EFE2]/92 dark:bg-[#191714]/94 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_2px_6px_rgba(32,25,17,0.05),0_10px_24px_-12px_rgba(32,25,17,0.14),inset_0_1px_0_rgba(255,252,244,0.65)] dark:shadow-[0_10px_24px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,244,224,0.06)]">
                  <p className="font-display text-2xl font-semibold text-[#191613] dark:text-[#F2ECE1] tabular-nums">
                    30
                  </p>
                  <p className="text-xs text-[#615445] dark:text-[#A89D90]">
                    разделов пути обучения как в Duolingo
                  </p>
                </div>
              </Tilt3D>
              <Tilt3D maxTilt={5} scaleOnHover={1.02} glareRounded="rounded-2xl">
                <div className="theme-surface h-full rounded-2xl p-3.5 bg-[#F6EFE2]/92 dark:bg-[#191714]/94 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_2px_6px_rgba(32,25,17,0.05),0_10px_24px_-12px_rgba(32,25,17,0.14),inset_0_1px_0_rgba(255,252,244,0.65)] dark:shadow-[0_10px_24px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,244,224,0.06)]">
                  <p className="font-display text-2xl font-semibold text-[#191613] dark:text-[#F2ECE1] tabular-nums">
                    13 тем
                  </p>
                  <p className="text-xs text-[#615445] dark:text-[#A89D90]">
                    викторин открыты сразу для всех
                  </p>
                </div>
              </Tilt3D>
              <Tilt3D maxTilt={5} scaleOnHover={1.02} glareRounded="rounded-2xl">
                <div className="theme-surface h-full rounded-2xl p-3.5 bg-[#F6EFE2]/92 dark:bg-[#191714]/94 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_2px_6px_rgba(32,25,17,0.05),0_10px_24px_-12px_rgba(32,25,17,0.14),inset_0_1px_0_rgba(255,252,244,0.65)] dark:shadow-[0_10px_24px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,244,224,0.06)]">
                  <p className="font-display text-2xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                    3D и XP
                  </p>
                  <p className="text-xs text-[#615445] dark:text-[#A89D90]">
                    7 лиг знаний, щиты и 3D-карточки
                  </p>
                </div>
              </Tilt3D>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                href={ZNATOK_LINKS.webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors shadow-[0_8px_22px_rgba(25,22,19,0.22)] whitespace-nowrap"
              >
                <Globe className="w-4 h-4" />
                <span>Открыть Знаток Исляма</span>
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
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full"
            >
              <ZnatokPhonePreview />
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* 2. 6 Core Features (matching FeaturesSection of Хисн аль-Муслим) */}
      <section className="relative py-12 sm:py-20 bg-transparent">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10 sm:mb-14 space-y-3">
            <p className="text-xs sm:text-[13px] font-medium text-[#7A6142] dark:text-[#CBB694]">
              Приложение 02 · Знаток Исляма
            </p>
            <h2
              className="font-display text-3xl sm:text-[40px] font-semibold text-[#191613] dark:text-[#F2ECE1] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Возможности «Знаток Исляма»
            </h2>
            <p className="text-sm sm:text-base text-[#554A3D] dark:text-[#B4A999] leading-relaxed">
              Пошаговое обучение в стиле Duolingo, интерактивные викторины и
              проверенные первоисточники в одном приложении.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {ZNATOK_FEATURES.map((feature, index) => {
              const Icon = ZNATOK_ICON_MAP[feature.iconName];

              return (
                <Reveal key={feature.id} delay={index * 0.06} className="h-full">
                  <Tilt3D
                    maxTilt={7}
                    scaleOnHover={1.018}
                    glareRounded="rounded-[24px]"
                    className="h-full"
                  >
                    <article className="theme-surface group relative overflow-hidden h-full rounded-[24px] p-6 sm:p-7 bg-[#F6EFE2]/92 dark:bg-[#191714]/95 border border-[#3B3022]/15 dark:border-[#C8B594]/18 hover:border-[#3B3022]/32 dark:hover:border-[#C8B594]/38 shadow-[0_1px_2px_rgba(32,25,17,0.06),0_12px_28px_-12px_rgba(32,25,17,0.16),0_26px_50px_-22px_rgba(32,25,17,0.14),inset_0_1px_0_rgba(255,252,244,0.7)] hover:shadow-[0_4px_10px_rgba(32,25,17,0.08),0_20px_40px_-14px_rgba(32,25,17,0.24),0_34px_64px_-22px_rgba(32,25,17,0.18),inset_0_1px_0_rgba(255,252,244,0.85)] dark:shadow-[0_2px_6px_rgba(0,0,0,0.55),0_14px_34px_-12px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,244,224,0.08)] dark:hover:shadow-[0_6px_16px_rgba(0,0,0,0.65),0_22px_48px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,244,224,0.14)] flex flex-col justify-between gap-5 transition-colors duration-200">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[radial-gradient(circle,rgba(122,97,66,0.12)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(199,179,146,0.12)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                      <div className="relative space-y-4">
                        <div className="flex items-center justify-between gap-4">
                          <div className="w-11 h-11 rounded-2xl bg-[#E7DAC2] dark:bg-[#27221C] border border-[#3B3022]/14 dark:border-[#C8B594]/20 flex items-center justify-center text-[#1D1915] dark:text-[#D5C3A5] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3">
                            <Icon className="w-5 h-5" />
                          </div>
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

      {/* 3. Interface Gallery (4 Phone Screens matching Хисн аль-Муслим) */}
      <ZnatokInterfaceGallery />

      {/* 4. Course Path & 13 Quiz Sections Preview */}
      <section className="relative py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Course 30 Sections Preview */}
          <Reveal>
            <div className="theme-surface h-full rounded-[28px] p-6 sm:p-8 bg-[#F6EFE2]/92 dark:bg-[#191714]/95 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_10px_30px_-14px_rgba(32,25,17,0.12)]">
              <div className="mb-6 space-y-2">
                <p className="text-xs font-medium text-[#7A6142] dark:text-[#CBB694]">
                  Путь обучения (как в Duolingo) · 30 разделов
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                  Примеры тем курса
                </h3>
                <p className="text-sm text-[#554A3D] dark:text-[#B4A999]">
                  В каждом разделе — пошаговые уроки, сундук знаний и итоговая
                  проверка.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ZNATOK_COURSE_TOPICS.map((item) => (
                  <Tilt3D
                    key={item.order}
                    maxTilt={4.5}
                    scaleOnHover={1.015}
                    glareRounded="rounded-2xl"
                  >
                    <div className="theme-surface p-3 rounded-2xl bg-[#ECE3D2]/75 dark:bg-[#12100E]/90 border border-[#3B3022]/10 dark:border-[#C8B594]/14 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[11px] font-semibold text-[#7A6142] dark:text-[#CBB694] tabular-nums shrink-0">
                          {item.order}
                        </span>
                        <span className="text-xs font-medium text-[#191613] dark:text-[#F2ECE1] truncate">
                          {item.title}
                        </span>
                      </div>
                      <span
                        lang="ar"
                        dir="rtl"
                        className="font-arabic text-xs text-[#7A6142] dark:text-[#CBB694] shrink-0"
                      >
                        {item.ar}
                      </span>
                    </div>
                  </Tilt3D>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 13 Quiz Sections Preview */}
          <Reveal delay={0.08}>
            <div className="theme-surface h-full rounded-[28px] p-6 sm:p-8 bg-[#F6EFE2]/92 dark:bg-[#191714]/95 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_10px_30px_-14px_rgba(32,25,17,0.12)]">
              <div className="mb-6 space-y-2">
                <p className="text-xs font-medium text-[#7A6142] dark:text-[#CBB694]">
                  Открыто для всех сразу · 13 разделов
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                  Викторина по Исляму
                </h3>
                <p className="text-sm text-[#554A3D] dark:text-[#B4A999]">
                  Понятные вопросы без номеров аятов с подробными объяснениями.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ZNATOK_QUIZ_TOPICS.map((topic) => (
                  <Tilt3D
                    key={topic.title}
                    maxTilt={4.5}
                    scaleOnHover={1.015}
                    glareRounded="rounded-2xl"
                  >
                    <div className="theme-surface p-3 rounded-2xl bg-[#ECE3D2]/75 dark:bg-[#12100E]/90 border border-[#3B3022]/10 dark:border-[#C8B594]/14 flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#191613] dark:text-[#F2ECE1] truncate">
                        {topic.title}
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-[#DFD2BA] dark:bg-[#27221C] text-[10px] font-medium text-[#52473A] dark:text-[#CBB694] shrink-0">
                        {topic.tag}
                      </span>
                    </div>
                  </Tilt3D>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Launch & Platform Install Section (matching DownloadSection of Хисн аль-Муслим) */}
      <section className="py-12 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-6">
          <Reveal>
            <Tilt3D
              maxTilt={3.5}
              scaleOnHover={1.008}
              glareRounded="rounded-[28px] sm:rounded-[32px]"
            >
              <div className="theme-surface relative overflow-hidden rounded-[28px] sm:rounded-[32px] p-6 sm:p-10 lg:p-12 bg-gradient-to-br from-[#F5EEDE] via-[#EAE0C8] to-[#DFCFAF] dark:from-[#221E19] dark:via-[#1B1814] dark:to-[#14120F] border border-[#3B3022]/22 dark:border-[#C8B594]/24 shadow-[0_18px_48px_-16px_rgba(32,25,17,0.18)] dark:shadow-[0_24px_56px_-16px_rgba(0,0,0,0.65)]">
                <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5 max-w-2xl">
                    <div className="w-14 h-14 rounded-2xl bg-[#1D1915] dark:bg-[#C7B392] text-[#F7F1E5] dark:text-[#141210] flex items-center justify-center shrink-0 shadow-[0_8px_20px_rgba(29,25,21,0.22)]">
                      <GraduationCap className="w-6 h-6" />
                    </div>

                    <div className="space-y-2.5">
                      <p className="text-xs font-medium text-[#7A6142] dark:text-[#CBB694]">
                        Установка · Знаток Исляма
                      </p>
                      <h2
                        className="font-display text-3xl sm:text-[38px] font-semibold text-[#191613] dark:text-[#F2ECE1] leading-[1.12]"
                        style={{ textWrap: 'balance' }}
                      >
                        Откройте «Знаток Исляма» сейчас
                      </h2>
                      <p className="text-sm sm:text-base text-[#4E4337] dark:text-[#B4A999] leading-relaxed">
                        Запустите веб-приложение в браузере или установите как
                        отдельную программу на iPhone, iPad, Android и Windows по
                        пошаговой инструкции ниже.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                    <motion.a
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      href={ZNATOK_LINKS.webAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors shadow-[0_6px_18px_rgba(29,25,21,0.22)] whitespace-nowrap"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Открыть Знаток Исляма</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </motion.a>

                    <motion.button
                      type="button"
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      onClick={onOpenInstallModal}
                      className="theme-surface inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-medium text-[#191613] dark:text-[#F2ECE1] bg-[#F7F1E5]/92 hover:bg-[#F7F1E5] dark:bg-[#24201B]/90 dark:hover:bg-[#2E2922] border border-[#3B3022]/18 dark:border-[#C8B594]/22 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-[#7A6142] dark:text-[#CBB694]" />
                      <span>Установить приложение</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </Tilt3D>
          </Reveal>

          {/* 3-Platform Install Guide for Знаток Исляма */}
          <Reveal delay={0.08}>
            <div className="theme-surface rounded-[28px] p-5 sm:p-8 lg:p-10 bg-[#F6EFE2]/92 dark:bg-[#191714]/95 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_10px_30px_-14px_rgba(32,25,17,0.12)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.55)]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#3B3022]/12 dark:border-[#C8B594]/14">
                <div className="space-y-1">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                    Инструкция по установке «Знаток Исляма»
                  </h3>
                  <p className="text-sm text-[#554A3D] dark:text-[#A89D90]">
                    Выберите вашу платформу для быстрой установки на главный
                    экран
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Выбор платформы для Знаток Исляма"
                  className="theme-surface w-full lg:w-auto grid grid-cols-3 lg:inline-flex gap-1 p-1.5 rounded-2xl bg-[#E7DAC2] dark:bg-[#12100E] border border-[#3B3022]/12 dark:border-[#C8B594]/16"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activePlatform === 'ios'}
                    onClick={() => setActivePlatform('ios')}
                    className={`relative px-2 sm:px-4 py-2 rounded-xl text-[11px] sm:text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center justify-center min-w-0 ${
                      activePlatform === 'ios'
                        ? 'text-[#F7F1E5] dark:text-[#141210]'
                        : 'text-[#52473A] dark:text-[#B4A999] hover:text-[#191613] dark:hover:text-[#F2ECE1]'
                    }`}
                  >
                    {activePlatform === 'ios' && (
                      <motion.span
                        layoutId="znatok-platform-tab-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-[#1D1915] dark:bg-[#C7B392] shadow-sm"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center justify-center gap-1.5 truncate">
                      <TabletSmartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span className="sm:hidden truncate">iOS / iPad</span>
                      <span className="hidden sm:inline truncate">iPhone и iPad</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activePlatform === 'android'}
                    onClick={() => setActivePlatform('android')}
                    className={`relative px-2 sm:px-4 py-2 rounded-xl text-[11px] sm:text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center justify-center min-w-0 ${
                      activePlatform === 'android'
                        ? 'text-[#F7F1E5] dark:text-[#141210]'
                        : 'text-[#52473A] dark:text-[#B4A999] hover:text-[#191613] dark:hover:text-[#F2ECE1]'
                    }`}
                  >
                    {activePlatform === 'android' && (
                      <motion.span
                        layoutId="znatok-platform-tab-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-[#1D1915] dark:bg-[#C7B392] shadow-sm"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center justify-center gap-1.5 truncate">
                      <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span className="truncate">Android</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activePlatform === 'windows'}
                    onClick={() => setActivePlatform('windows')}
                    className={`relative px-2 sm:px-4 py-2 rounded-xl text-[11px] sm:text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center justify-center min-w-0 ${
                      activePlatform === 'windows'
                        ? 'text-[#F7F1E5] dark:text-[#141210]'
                        : 'text-[#52473A] dark:text-[#B4A999] hover:text-[#191613] dark:hover:text-[#F2ECE1]'
                    }`}
                  >
                    {activePlatform === 'windows' && (
                      <motion.span
                        layoutId="znatok-platform-tab-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-[#1D1915] dark:bg-[#C7B392] shadow-sm"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center justify-center gap-1.5 truncate">
                      <Monitor className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span className="truncate">Windows</span>
                    </span>
                  </button>
                </div>
              </div>

              <div className="pt-6 sm:pt-8">
                <AnimatePresence mode="wait">
                  {activePlatform === 'ios' && (
                    <motion.div
                      key="znatok-ios"
                      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                    >
                      <div className="lg:col-span-5 space-y-4">
                        <div className="space-y-1.5">
                          <p className="text-xs font-medium text-[#7A6142] dark:text-[#CBB694]">
                            Ссылка для установки через Safari
                          </p>
                          <h4 className="font-display text-2xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                            Для iPhone и iPad
                          </h4>
                          <p className="text-sm text-[#52473A] dark:text-[#B4A999] leading-relaxed">
                            Добавляется с сайта прямо на главный экран iPhone
                            или iPad как отдельное приложение.
                          </p>
                        </div>

                        <div className="theme-surface p-3 rounded-2xl bg-[#ECE3D2]/80 dark:bg-[#12100E] border border-[#3B3022]/14 dark:border-[#C8B594]/18 flex items-center justify-between gap-2">
                          <a
                            href={ZNATOK_LINKS.webAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs sm:text-sm font-medium text-[#7A6142] dark:text-[#D5C3A5] hover:underline truncate"
                          >
                            {ZNATOK_LINKS.webAppUrl}
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyLink}
                            className="theme-surface inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#F6EFE2] dark:bg-[#24201B] text-[#191613] dark:text-[#F2ECE1] border border-[#3B3022]/16 dark:border-[#C8B594]/22 hover:bg-[#E7DAC2] dark:hover:bg-[#2F2A23] transition-colors shrink-0 cursor-pointer"
                          >
                            {copied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#3F5926] dark:text-[#A8D17B]" />
                                <span>Скопировано</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-[#7A6142] dark:text-[#CBB694]" />
                                <span>Копировать</span>
                              </>
                            )}
                          </button>
                        </div>

                        <a
                          href={ZNATOK_LINKS.webAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors shadow-sm"
                        >
                          <Globe className="w-4 h-4" />
                          <span>Открыть в Safari</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                        </a>
                      </div>

                      <div className="lg:col-span-7">
                        <ol className="space-y-3">
                          {IOS_INSTALL_STEPS.map((stepText, idx) => (
                            <li key={stepText} className="list-none">
                              <Tilt3D
                                maxTilt={4.5}
                                scaleOnHover={1.012}
                                glareRounded="rounded-2xl"
                              >
                                <div className="theme-surface flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-[#ECE3D2]/75 dark:bg-[#12100E]/90 border border-[#3B3022]/10 dark:border-[#C8B594]/14">
                                  <span className="w-8 h-8 rounded-xl bg-[#DFD2BA] dark:bg-[#27221C] border border-[#3B3022]/15 dark:border-[#C8B594]/20 text-xs font-semibold text-[#191613] dark:text-[#D5C3A5] flex items-center justify-center shrink-0 tabular-nums">
                                    {idx + 1}
                                  </span>
                                  <span className="text-sm sm:text-[15px] text-[#191613] dark:text-[#F2ECE1] leading-snug flex-1">
                                    {stepText}
                                  </span>
                                  {idx === 1 && (
                                    <Share
                                      aria-hidden="true"
                                      className="w-4 h-4 text-[#7A6142] dark:text-[#CBB694] shrink-0 hidden sm:block"
                                    />
                                  )}
                                  {idx === 3 && (
                                    <PlusSquare
                                      aria-hidden="true"
                                      className="w-4 h-4 text-[#7A6142] dark:text-[#CBB694] shrink-0 hidden sm:block"
                                    />
                                  )}
                                </div>
                              </Tilt3D>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </motion.div>
                  )}

                  {activePlatform === 'android' && (
                    <motion.div
                      key="znatok-android"
                      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                    >
                      <div className="lg:col-span-5 space-y-4">
                        <div className="space-y-1.5">
                          <p className="text-xs font-medium text-[#7A6142] dark:text-[#CBB694]">
                            Установка через Google Chrome
                          </p>
                          <h4 className="font-display text-2xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                            Для Android
                          </h4>
                          <p className="text-sm text-[#52473A] dark:text-[#B4A999] leading-relaxed">
                            Откройте сайт в Google Chrome и установите
                            «Знаток Исляма» на рабочий стол в пару нажатий.
                          </p>
                        </div>

                        <a
                          href={ZNATOK_LINKS.webAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors shadow-sm"
                        >
                          <Globe className="w-4 h-4" />
                          <span>Открыть в Chrome</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                        </a>
                      </div>

                      <div className="lg:col-span-7">
                        <ol className="space-y-3">
                          {ZNATOK_ANDROID_INSTALL_STEPS.map((stepText, idx) => (
                            <li key={stepText} className="list-none">
                              <Tilt3D
                                maxTilt={4.5}
                                scaleOnHover={1.012}
                                glareRounded="rounded-2xl"
                              >
                                <div className="theme-surface flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-[#ECE3D2]/75 dark:bg-[#12100E]/90 border border-[#3B3022]/10 dark:border-[#C8B594]/14">
                                  <span className="w-8 h-8 rounded-xl bg-[#DFD2BA] dark:bg-[#27221C] border border-[#3B3022]/15 dark:border-[#C8B594]/20 text-xs font-semibold text-[#191613] dark:text-[#D5C3A5] flex items-center justify-center shrink-0 tabular-nums">
                                    {idx + 1}
                                  </span>
                                  <span className="text-sm sm:text-[15px] text-[#191613] dark:text-[#F2ECE1] leading-snug flex-1">
                                    {stepText}
                                  </span>
                                </div>
                              </Tilt3D>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </motion.div>
                  )}

                  {activePlatform === 'windows' && (
                    <motion.div
                      key="znatok-windows"
                      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                    >
                      <div className="lg:col-span-5 space-y-4">
                        <div className="space-y-1.5">
                          <p className="text-xs font-medium text-[#7A6142] dark:text-[#CBB694]">
                            Установка через Google Chrome
                          </p>
                          <h4 className="font-display text-2xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                            Для Windows (ПК и ноутбук)
                          </h4>
                          <p className="text-sm text-[#52473A] dark:text-[#B4A999] leading-relaxed">
                            Откройте приложение обязательно через Google Chrome,
                            чтобы установить его как отдельную программу на ПК.
                          </p>
                        </div>

                        <div className="theme-surface p-3 rounded-2xl bg-[#ECE3D2]/80 dark:bg-[#12100E] border border-[#3B3022]/14 dark:border-[#C8B594]/18 flex items-center justify-between gap-2">
                          <a
                            href={ZNATOK_LINKS.webAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs sm:text-sm font-medium text-[#7A6142] dark:text-[#D5C3A5] hover:underline truncate"
                          >
                            {ZNATOK_LINKS.webAppUrl}
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyLink}
                            className="theme-surface inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#F6EFE2] dark:bg-[#24201B] text-[#191613] dark:text-[#F2ECE1] border border-[#3B3022]/16 dark:border-[#C8B594]/22 hover:bg-[#E7DAC2] dark:hover:bg-[#2F2A23] transition-colors shrink-0 cursor-pointer"
                          >
                            {copied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#3F5926] dark:text-[#A8D17B]" />
                                <span>Скопировано</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-[#7A6142] dark:text-[#CBB694]" />
                                <span>Копировать</span>
                              </>
                            )}
                          </button>
                        </div>

                        <a
                          href={ZNATOK_LINKS.webAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors shadow-sm"
                        >
                          <Globe className="w-4 h-4" />
                          <span>Открыть в Google Chrome</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                        </a>
                      </div>

                      <div className="lg:col-span-7">
                        <ol className="space-y-3">
                          {WINDOWS_INSTALL_STEPS.map((stepText, idx) => (
                            <li key={stepText} className="list-none">
                              <Tilt3D
                                maxTilt={4.5}
                                scaleOnHover={1.012}
                                glareRounded="rounded-2xl"
                              >
                                <div className="theme-surface flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-[#ECE3D2]/75 dark:bg-[#12100E]/90 border border-[#3B3022]/10 dark:border-[#C8B594]/14">
                                  <span className="w-8 h-8 rounded-xl bg-[#DFD2BA] dark:bg-[#27221C] border border-[#3B3022]/15 dark:border-[#C8B594]/20 text-xs font-semibold text-[#191613] dark:text-[#D5C3A5] flex items-center justify-center shrink-0 tabular-nums">
                                    {idx + 1}
                                  </span>
                                  <span className="text-sm sm:text-[15px] text-[#191613] dark:text-[#F2ECE1] leading-snug flex-1">
                                    {stepText}
                                  </span>
                                  {idx === 1 && (
                                    <MoreVertical
                                      aria-hidden="true"
                                      className="w-4 h-4 text-[#7A6142] dark:text-[#CBB694] shrink-0 hidden sm:block"
                                    />
                                  )}
                                  {idx === 3 && (
                                    <Download
                                      aria-hidden="true"
                                      className="w-4 h-4 text-[#7A6142] dark:text-[#CBB694] shrink-0 hidden sm:block"
                                    />
                                  )}
                                </div>
                              </Tilt3D>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
