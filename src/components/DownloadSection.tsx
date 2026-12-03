import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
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
} from '../data/content';
import { InstallPlatform } from './InstallModal';
import { Reveal } from './Reveal';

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
        {/* Main Accent Banner styled after "Вечерние азкары" */}
        <Reveal>
          <div className="theme-surface relative overflow-hidden rounded-[28px] sm:rounded-[32px] p-6 sm:p-10 lg:p-12 bg-gradient-to-br from-[#EFE0C8] via-[#E8D5B6] to-[#DFC7A0] dark:from-[#2B2219] dark:via-[#241D16] dark:to-[#1D1712] border border-[#7C5426]/28 dark:border-[#C89456]/28 shadow-[0_18px_48px_-16px_rgba(124,84,38,0.18)] dark:shadow-[0_24px_56px_-16px_rgba(0,0,0,0.6)]">
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [1, 1.1, 1], opacity: [0.5, 0.85, 0.5] }
              }
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -right-16 -top-16 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(255,251,245,0.48)_0%,rgba(255,251,245,0)_70%)] dark:bg-[radial-gradient(circle,rgba(200,148,86,0.16)_0%,rgba(200,148,86,0)_70%)]"
            />

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex flex-col sm:flex-row sm:items-start gap-5 max-w-2xl">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { rotate: -6, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="w-14 h-14 rounded-2xl bg-[#7C5426] dark:bg-[#96652E] text-[#FFFBF5] flex items-center justify-center shrink-0 shadow-[0_6px_18px_rgba(124,84,38,0.28)]"
                >
                  <Smartphone className="w-6 h-6" />
                </motion.div>

                <div className="space-y-2.5">
                  <h2
                    className="font-display text-3xl sm:text-[38px] font-semibold text-[#1F1914] dark:text-[#F3EDE2] leading-[1.12]"
                    style={{ textWrap: 'balance' }}
                  >
                    Начните чтение прямо сейчас
                  </h2>
                  <p className="text-sm sm:text-base text-[#4D4238] dark:text-[#C5B9AB] leading-relaxed">
                    Откройте веб-приложение на iPhone, iPad или компьютере по
                    ссылке ниже, либо скачайте приложение по инструкции для
                    вашего устройства.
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
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-medium text-[#FFFBF5] bg-[#7C5426] hover:bg-[#67441D] dark:bg-[#96652E] dark:hover:bg-[#A67237] transition-colors duration-200 shadow-[0_6px_18px_rgba(124,84,38,0.26)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5426] dark:focus-visible:ring-[#C89456]"
                >
                  <Globe className="w-4 h-4" />
                  <span>Открыть веб-приложение</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </motion.a>

                <motion.button
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  onClick={() => onOpenInstallModal()}
                  className="theme-surface inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-[15px] font-medium text-[#1F1914] dark:text-[#F3EDE2] bg-[#FCF9F2]/90 hover:bg-[#FCF9F2] dark:bg-[#1B1713]/90 dark:hover:bg-[#161412] border border-[#7C5426]/20 dark:border-[#C89456]/25 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5426] dark:focus-visible:ring-[#C89456]"
                >
                  <Download className="w-4 h-4 text-[#7C5426] dark:text-[#D4A36A]" />
                  <span>Скачать приложение</span>
                </motion.button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive Platform Installation Guide (iPhone/iPad & Android) */}
        <Reveal delay={0.08}>
          <div className="theme-surface rounded-[28px] p-5 sm:p-8 lg:p-10 bg-[#FCF9F2] dark:bg-[#211D19] border border-[#7C5426]/14 dark:border-[#C89456]/18 shadow-[0_10px_30px_-14px_rgba(74,50,22,0.1)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.48)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-[#7C5426]/12 dark:border-[#C89456]/14">
              <div className="space-y-1">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F1914] dark:text-[#F3EDE2]">
                  Инструкция по установке
                </h3>
                <p className="text-sm text-[#665B50] dark:text-[#A89D90]">
                  Выберите вашу платформу для быстрой установки на главный экран
                </p>
              </div>

              {/* Fixed mobile segmented platform switch: w-full grid-cols-2 on mobile, inline-flex on sm+ */}
              <div
                role="tablist"
                aria-label="Выбор платформы"
                className="theme-surface w-full md:w-auto grid grid-cols-2 md:inline-flex gap-1 p-1.5 rounded-2xl bg-[#EFE9DD] dark:bg-[#161412] border border-[#7C5426]/12 dark:border-[#C89456]/15"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePlatform === 'ios'}
                  onClick={() => setActivePlatform('ios')}
                  className={`relative px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center justify-center min-w-0 ${
                    activePlatform === 'ios'
                      ? 'text-[#FFFBF5]'
                      : 'text-[#5C5146] dark:text-[#B4A99B] hover:text-[#1F1914] dark:hover:text-[#F3EDE2]'
                  }`}
                >
                  {activePlatform === 'ios' && (
                    <motion.span
                      layoutId="platform-tab-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#7C5426] dark:bg-[#96652E] shadow-sm"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center justify-center gap-1.5 truncate">
                    <TabletSmartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span className="truncate">iPhone и iPad</span>
                  </span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activePlatform === 'android'}
                  onClick={() => setActivePlatform('android')}
                  className={`relative px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center justify-center min-w-0 ${
                    activePlatform === 'android'
                      ? 'text-[#FFFBF5]'
                      : 'text-[#5C5146] dark:text-[#B4A99B] hover:text-[#1F1914] dark:hover:text-[#F3EDE2]'
                  }`}
                >
                  {activePlatform === 'android' && (
                    <motion.span
                      layoutId="platform-tab-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#7C5426] dark:bg-[#96652E] shadow-sm"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center justify-center gap-1.5 truncate">
                    <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span className="truncate">Android</span>
                  </span>
                </button>
              </div>
            </div>

            <div className="pt-6 sm:pt-8">
              <AnimatePresence mode="wait">
                {activePlatform === 'ios' ? (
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
                        <p className="text-xs font-medium text-[#7C5426] dark:text-[#D4A36A]">
                          Ссылка для установки через Safari
                        </p>
                        <h4 className="font-display text-2xl font-semibold text-[#1F1914] dark:text-[#F3EDE2]">
                          Для iPhone и iPad
                        </h4>
                        <p className="text-sm text-[#5C5146] dark:text-[#B4A99B] leading-relaxed">
                          Приложение устанавливается напрямую из Safari и
                          открывается с рабочего стола как отдельное приложение.
                        </p>
                      </div>

                      <div className="theme-surface p-3 rounded-2xl bg-[#F7F3EB] dark:bg-[#191613] border border-[#7C5426]/14 dark:border-[#C89456]/18 flex items-center justify-between gap-2">
                        <a
                          href={APP_LINKS.webAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs sm:text-sm font-medium text-[#7C5426] dark:text-[#E2B780] hover:underline truncate"
                        >
                          {APP_LINKS.webAppUrl}
                        </a>

                        <motion.button
                          type="button"
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                          onClick={handleCopyLink}
                          aria-label="Скопировать ссылку для установки"
                          className="theme-surface inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#FCF9F2] dark:bg-[#26211C] text-[#1F1914] dark:text-[#F3EDE2] border border-[#7C5426]/16 dark:border-[#C89456]/22 hover:bg-[#EFE9DD] dark:hover:bg-[#302922] transition-colors shrink-0 cursor-pointer"
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {copied ? (
                              <motion.span
                                key="copied"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="inline-flex items-center gap-1.5 text-[#5D7A3C] dark:text-[#9CCB6B]"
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
                                <Copy className="w-3.5 h-3.5 text-[#7C5426] dark:text-[#D4A36A]" />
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
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#FFFBF5] bg-[#7C5426] hover:bg-[#67441D] dark:bg-[#96652E] dark:hover:bg-[#A67237] transition-colors shadow-sm"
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
                            className="theme-surface flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-[#F7F3EB]/75 dark:bg-[#191613]/90 border border-[#7C5426]/10 dark:border-[#C89456]/12"
                          >
                            <span className="w-8 h-8 rounded-xl bg-[#EFE9DD] dark:bg-[#2B241D] border border-[#7C5426]/15 dark:border-[#C89456]/20 text-xs font-semibold text-[#7C5426] dark:text-[#D4A36A] flex items-center justify-center shrink-0 tabular-nums">
                              {idx + 1}
                            </span>
                            <span className="text-sm sm:text-[15px] text-[#1F1914] dark:text-[#F3EDE2] leading-snug flex-1">
                              {stepText}
                            </span>
                            {idx === 1 && (
                              <Share
                                aria-hidden="true"
                                className="w-4 h-4 text-[#7C5426] dark:text-[#D4A36A] shrink-0 hidden sm:block"
                              />
                            )}
                            {idx === 3 && (
                              <PlusSquare
                                aria-hidden="true"
                                className="w-4 h-4 text-[#7C5426] dark:text-[#D4A36A] shrink-0 hidden sm:block"
                              />
                            )}
                          </motion.li>
                        ))}
                      </ol>
                    </div>
                  </motion.div>
                ) : (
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
                        <p className="text-xs font-medium text-[#7C5426] dark:text-[#D4A36A]">
                          Установка APK-файла
                        </p>
                        <h4 className="font-display text-2xl font-semibold text-[#1F1914] dark:text-[#F3EDE2]">
                          Для Android
                        </h4>
                        <p className="text-sm text-[#5C5146] dark:text-[#B4A99B] leading-relaxed">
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
                          className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl text-sm font-medium text-[#FFFBF5] bg-[#7C5426] hover:bg-[#67441D] dark:bg-[#96652E] dark:hover:bg-[#A67237] transition-colors shadow-sm whitespace-nowrap"
                        >
                          <Send className="w-4 h-4" />
                          <span>Telegram-канал (t.me/hisnmuslim_news)</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                        </motion.a>

                        <a
                          href={APP_LINKS.webAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="theme-surface inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-medium text-[#1F1914] dark:text-[#F3EDE2] bg-[#F7F3EB] dark:bg-[#191613] border border-[#7C5426]/16 dark:border-[#C89456]/22 hover:bg-[#EFE9DD] dark:hover:bg-[#2B2520] transition-colors whitespace-nowrap"
                        >
                          <Globe className="w-4 h-4 text-[#7C5426] dark:text-[#D4A36A]" />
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
                            className="theme-surface flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-[#F7F3EB]/75 dark:bg-[#191613]/90 border border-[#7C5426]/10 dark:border-[#C89456]/12"
                          >
                            <span className="w-8 h-8 rounded-xl bg-[#EFE9DD] dark:bg-[#2B241D] border border-[#7C5426]/15 dark:border-[#C89456]/20 text-xs font-semibold text-[#7C5426] dark:text-[#D4A36A] flex items-center justify-center shrink-0 tabular-nums">
                              {idx + 1}
                            </span>
                            <span className="text-sm sm:text-[15px] text-[#1F1914] dark:text-[#F3EDE2] leading-snug flex-1">
                              {stepText}
                            </span>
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
