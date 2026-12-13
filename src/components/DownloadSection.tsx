import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Monitor,
  MoreVertical,
  PlusSquare,
  Send,
  Share,
  Smartphone,
  TabletSmartphone,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ANDROID_INSTALL_STEPS,
  APP_LINKS,
  IOS_INSTALL_STEPS,
  WINDOWS_INSTALL_STEPS,
} from '../data/content';
import { InstallPlatform } from './InstallModal';
import { Reveal } from './Reveal';
import { Tilt3D } from './Tilt3D';

type PlatformTab = InstallPlatform;

interface DownloadSectionProps {
  onOpenInstallModal: (platform?: InstallPlatform) => void;
}

export function DownloadSection({ onOpenInstallModal }: DownloadSectionProps) {
  const [activePlatform, setActivePlatform] = useState<PlatformTab>('ios');
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(APP_LINKS.webAppUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="download" className="py-12 sm:py-20">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-6">
        {/* Main Accent Banner */}
        <Reveal>
          <Tilt3D
            maxTilt={3.5}
            scaleOnHover={1.008}
            glareRounded="rounded-[28px] sm:rounded-[32px]"
          >
            <div className="theme-surface relative overflow-hidden rounded-[28px] sm:rounded-[32px] p-6 sm:p-10 lg:p-12 bg-gradient-to-br from-[#F5EEDE] via-[#EAE0C8] to-[#DFCFAF] dark:from-[#221E19] dark:via-[#1B1814] dark:to-[#14120F] border border-[#3B3022]/22 dark:border-[#C8B594]/24 shadow-[0_18px_48px_-16px_rgba(32,25,17,0.18)] dark:shadow-[0_24px_56px_-16px_rgba(0,0,0,0.65)]">
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.1, 1], opacity: [0.45, 0.8, 0.45] }
                }
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -right-16 -top-16 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(255,250,240,0.5)_0%,rgba(255,250,240,0)_70%)] dark:bg-[radial-gradient(circle,rgba(199,179,146,0.14)_0%,rgba(199,179,146,0)_70%)]"
              />

              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="flex flex-col sm:flex-row sm:items-start gap-5 max-w-2xl">
                  <motion.div
                    whileHover={
                      prefersReducedMotion ? undefined : { rotate: -6, scale: 1.05 }
                    }
                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                    className="w-14 h-14 rounded-2xl bg-[#1D1915] dark:bg-[#C7B392] text-[#F7F1E5] dark:text-[#141210] flex items-center justify-center shrink-0 shadow-[0_8px_20px_rgba(29,25,21,0.22)]"
                  >
                    <Smartphone className="w-6 h-6" />
                  </motion.div>

                  <div className="space-y-2.5">
                    <p className="text-xs font-medium text-[#7A6142] dark:text-[#CBB694]">
                      Установка · Хисн аль-Муслим
                    </p>
                    <h2
                      className="font-display text-3xl sm:text-[38px] font-semibold text-[#191613] dark:text-[#F2ECE1] leading-[1.12]"
                      style={{ textWrap: 'balance' }}
                    >
                      Скачайте «Хисн аль-Муслим» сейчас
                    </h2>
                    <p className="text-sm sm:text-base text-[#4E4337] dark:text-[#B4A999] leading-relaxed">
                      Откройте веб-приложение на iPhone, iPad, Android или
                      Windows по ссылке ниже и установите его на главный экран
                      по пошаговой инструкции.
                    </p>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                  <motion.a
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    href={APP_LINKS.webAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors duration-200 shadow-[0_6px_18px_rgba(29,25,21,0.22)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1915] dark:focus-visible:ring-[#C7B392]"
                  >
                    <Globe className="w-4 h-4" />
                    <span>Открыть веб-приложение</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </motion.a>

                  <motion.button
                    type="button"
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    onClick={() => onOpenInstallModal(activePlatform)}
                    className="theme-surface inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-medium text-[#191613] dark:text-[#F2ECE1] bg-[#F7F1E5]/92 hover:bg-[#F7F1E5] dark:bg-[#24201B]/90 dark:hover:bg-[#2E2922] border border-[#3B3022]/18 dark:border-[#C8B594]/22 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1915] dark:focus-visible:ring-[#C7B392]"
                  >
                    <Download className="w-4 h-4 text-[#7A6142] dark:text-[#CBB694]" />
                    <span>Скачать приложение</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </Tilt3D>
        </Reveal>

        {/* Interactive Platform Installation Guide (iPhone/iPad, Android, Windows) */}
        <Reveal delay={0.08}>
          <div className="theme-surface rounded-[28px] p-5 sm:p-8 lg:p-10 bg-[#F6EFE2]/92 dark:bg-[#191714]/95 border border-[#3B3022]/15 dark:border-[#C8B594]/18 shadow-[0_10px_30px_-14px_rgba(32,25,17,0.12)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.55)]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#3B3022]/12 dark:border-[#C8B594]/14">
              <div className="space-y-1">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                  Инструкция по установке «Хисн аль-Муслим»
                </h3>
                <p className="text-sm text-[#554A3D] dark:text-[#A89D90]">
                  Выберите вашу платформу для быстрой установки на главный экран
                </p>
              </div>

              {/* 3-tab platform switch: fluid grid-cols-3 on mobile, inline-flex on lg+ */}
              <div
                role="tablist"
                aria-label="Выбор платформы"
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
                      layoutId="platform-tab-bg"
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
                      layoutId="platform-tab-bg"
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
                      layoutId="platform-tab-bg"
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
                    key="ios-panel"
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                  >
                    {/* Left: Direct link & copy bar */}
                    <div className="lg:col-span-5 space-y-4">
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium text-[#7A6142] dark:text-[#CBB694]">
                          Ссылка для установки через Safari
                        </p>
                        <h4 className="font-display text-2xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                          Для iPhone и iPad
                        </h4>
                        <p className="text-sm text-[#52473A] dark:text-[#B4A999] leading-relaxed">
                          Приложение устанавливается напрямую из Safari и
                          открывается с рабочего стола как отдельное приложение.
                        </p>
                      </div>

                      <div className="theme-surface p-3 rounded-2xl bg-[#ECE3D2]/80 dark:bg-[#12100E] border border-[#3B3022]/14 dark:border-[#C8B594]/18 flex items-center justify-between gap-2">
                        <a
                          href={APP_LINKS.webAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs sm:text-sm font-medium text-[#7A6142] dark:text-[#D5C3A5] hover:underline truncate"
                        >
                          {APP_LINKS.webAppUrl}
                        </a>

                        <motion.button
                          type="button"
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                          onClick={handleCopyLink}
                          aria-label="Скопировать ссылку для установки"
                          className="theme-surface inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#F6EFE2] dark:bg-[#24201B] text-[#191613] dark:text-[#F2ECE1] border border-[#3B3022]/16 dark:border-[#C8B594]/22 hover:bg-[#E7DAC2] dark:hover:bg-[#2F2A23] transition-colors shrink-0 cursor-pointer"
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {copied ? (
                              <motion.span
                                key="copied"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="inline-flex items-center gap-1.5 text-[#3F5926] dark:text-[#A8D17B]"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Скопировано</span>
                              </motion.span>
                            ) : (
                              <motion.span
                                key="copy"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="inline-flex items-center gap-1.5"
                              >
                                <Copy className="w-3.5 h-3.5 text-[#7A6142] dark:text-[#CBB694]" />
                                <span>Копировать</span>
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </motion.button>
                      </div>

                      <a
                        href={APP_LINKS.webAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors shadow-sm"
                      >
                        <Globe className="w-4 h-4" />
                        <span>Открыть в Safari</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                      </a>
                    </div>

                    {/* Right: 5-step Safari installation guide */}
                    <div className="lg:col-span-7">
                      <ol className="space-y-3">
                        {IOS_INSTALL_STEPS.map((stepText, idx) => (
                          <motion.li
                            key={stepText}
                            initial={
                              prefersReducedMotion
                                ? undefined
                                : { opacity: 0, x: 12 }
                            }
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.35,
                              delay: idx * 0.06,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="list-none"
                          >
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
                          </motion.li>
                        ))}
                      </ol>
                    </div>
                  </motion.div>
                )}

                {activePlatform === 'android' && (
                  <motion.div
                    key="android-panel"
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                  >
                    <div className="lg:col-span-5 space-y-4">
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium text-[#7A6142] dark:text-[#CBB694]">
                          Установка APK-файла
                        </p>
                        <h4 className="font-display text-2xl font-semibold text-[#191613] dark:text-[#F2ECE1]">
                          Для Android
                        </h4>
                        <p className="text-sm text-[#52473A] dark:text-[#B4A999] leading-relaxed">
                          Вся информация по установке и актуальный APK-файл
                          опубликованы в нашем официальном Telegram-канале.
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-1">
                        <motion.a
                          whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                          href={APP_LINKS.apkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-xs sm:text-sm font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors shadow-sm min-w-0 max-w-full"
                        >
                          <Send className="w-4 h-4 shrink-0" />
                          <span className="truncate">Канал t.me/ibn_ismail_tech</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
                        </motion.a>

                        <a
                          href={APP_LINKS.webAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="theme-surface inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-medium text-[#191613] dark:text-[#F2ECE1] bg-[#ECE3D2]/80 dark:bg-[#12100E] border border-[#3B3022]/16 dark:border-[#C8B594]/22 hover:bg-[#DFD2BA] dark:hover:bg-[#27221C] transition-colors whitespace-nowrap"
                        >
                          <Globe className="w-4 h-4 text-[#7A6142] dark:text-[#CBB694]" />
                          <span>Открыть веб-версию</span>
                        </a>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <ol className="space-y-3">
                        {ANDROID_INSTALL_STEPS.map((stepText, idx) => (
                          <motion.li
                            key={stepText}
                            initial={
                              prefersReducedMotion
                                ? undefined
                                : { opacity: 0, x: 12 }
                            }
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.35,
                              delay: idx * 0.06,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="list-none"
                          >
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
                          </motion.li>
                        ))}
                      </ol>
                    </div>
                  </motion.div>
                )}

                {activePlatform === 'windows' && (
                  <motion.div
                    key="windows-panel"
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
                          Откройте приложение обязательно в браузере Google
                          Chrome, чтобы установить его как отдельную программу с
                          ярлыком на рабочем столе.
                        </p>
                      </div>

                      <div className="theme-surface p-3 rounded-2xl bg-[#ECE3D2]/80 dark:bg-[#12100E] border border-[#3B3022]/14 dark:border-[#C8B594]/18 flex items-center justify-between gap-2">
                        <a
                          href={APP_LINKS.webAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs sm:text-sm font-medium text-[#7A6142] dark:text-[#D5C3A5] hover:underline truncate"
                        >
                          {APP_LINKS.webAppUrl}
                        </a>

                        <motion.button
                          type="button"
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                          onClick={handleCopyLink}
                          aria-label="Скопировать ссылку для Google Chrome"
                          className="theme-surface inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#F6EFE2] dark:bg-[#24201B] text-[#191613] dark:text-[#F2ECE1] border border-[#3B3022]/16 dark:border-[#C8B594]/22 hover:bg-[#E7DAC2] dark:hover:bg-[#2F2A23] transition-colors shrink-0 cursor-pointer"
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {copied ? (
                              <motion.span
                                key="copied-win"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="inline-flex items-center gap-1.5 text-[#3F5926] dark:text-[#A8D17B]"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Скопировано</span>
                              </motion.span>
                            ) : (
                              <motion.span
                                key="copy-win"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="inline-flex items-center gap-1.5"
                              >
                                <Copy className="w-3.5 h-3.5 text-[#7A6142] dark:text-[#CBB694]" />
                                <span>Копировать</span>
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </motion.button>
                      </div>

                      <a
                        href={APP_LINKS.webAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors shadow-sm"
                      >
                        <Globe className="w-4 h-4" />
                        <span>Открыть в Google Chrome</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                      </a>
                    </div>

                    {/* Right: 5-step Windows Chrome installation guide */}
                    <div className="lg:col-span-7">
                      <ol className="space-y-3">
                        {WINDOWS_INSTALL_STEPS.map((stepText, idx) => (
                          <motion.li
                            key={stepText}
                            initial={
                              prefersReducedMotion
                                ? undefined
                                : { opacity: 0, x: 12 }
                            }
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.35,
                              delay: idx * 0.06,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="list-none"
                          >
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
                          </motion.li>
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
  );
}
