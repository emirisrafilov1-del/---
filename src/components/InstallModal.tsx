import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  PlusSquare,
  Send,
  Share,
  Smartphone,
  TabletSmartphone,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ANDROID_INSTALL_STEPS,
  APP_LINKS,
  IOS_INSTALL_STEPS,
} from '../data/content';

export type InstallPlatform = 'ios' | 'android';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlatform?: InstallPlatform;
}

export function detectDevicePlatform(): InstallPlatform {
  if (typeof navigator === 'undefined') return 'ios';
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  return 'ios';
}

export function InstallModal({
  isOpen,
  onClose,
  initialPlatform,
}: InstallModalProps) {
  const [platform, setPlatform] = useState<InstallPlatform>(
    initialPlatform ?? detectDevicePlatform()
  );
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isOpen) {
      setPlatform(initialPlatform ?? detectDevicePlatform());
    }
  }, [isOpen, initialPlatform]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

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
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Установка приложения Хисн аль-Муслим"
          className="fixed inset-0 z-50 bg-[#161412]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, scale: 0.95, y: 14 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, scale: 0.95, y: 14 }
            }
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="theme-surface relative w-full max-w-lg rounded-[28px] p-5 sm:p-7 bg-[#FCF9F2] dark:bg-[#211D19] border border-[#7C5426]/20 dark:border-[#C89456]/25 shadow-2xl my-auto max-h-[92vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#7C5426] dark:text-[#D4A36A]">
                  Установка приложения
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F1914] dark:text-[#F3EDE2] leading-tight">
                  Хисн аль-Муслим
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть окно"
                className="w-9 h-9 rounded-xl border border-[#7C5426]/18 dark:border-[#C89456]/22 bg-[#F7F3EB] dark:bg-[#191613] text-[#1F1914] dark:text-[#F3EDE2] flex items-center justify-center hover:bg-[#EFE9DD] dark:hover:bg-[#2B2520] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Platform Switcher — fluid 2-column grid so it never overflows mobile */}
            <div
              role="tablist"
              aria-label="Выбор устройства"
              className="theme-surface grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[#EFE9DD] dark:bg-[#161412] border border-[#7C5426]/12 dark:border-[#C89456]/15 mb-6"
            >
              <button
                type="button"
                role="tab"
                aria-selected={platform === 'ios'}
                onClick={() => setPlatform('ios')}
                className={`relative px-2.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5 min-w-0 ${
                  platform === 'ios'
                    ? 'text-[#FFFBF5]'
                    : 'text-[#5C5146] dark:text-[#B4A99B] hover:text-[#1F1914] dark:hover:text-[#F3EDE2]'
                }`}
              >
                {platform === 'ios' && (
                  <motion.span
                    layoutId="modal-platform-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#7C5426] dark:bg-[#96652E] shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center justify-center gap-1.5 truncate">
                  <TabletSmartphone className="w-4 h-4 shrink-0" />
                  <span className="truncate">iPhone и iPad</span>
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={platform === 'android'}
                onClick={() => setPlatform('android')}
                className={`relative px-2.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5 min-w-0 ${
                  platform === 'android'
                    ? 'text-[#FFFBF5]'
                    : 'text-[#5C5146] dark:text-[#B4A99B] hover:text-[#1F1914] dark:hover:text-[#F3EDE2]'
                }`}
              >
                {platform === 'android' && (
                  <motion.span
                    layoutId="modal-platform-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#7C5426] dark:bg-[#96652E] shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center justify-center gap-1.5 truncate">
                  <Smartphone className="w-4 h-4 shrink-0" />
                  <span className="truncate">Android</span>
                </span>
              </button>
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {platform === 'ios' ? (
                <motion.div
                  key="modal-ios"
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <ol className="space-y-2.5">
                    {IOS_INSTALL_STEPS.map((stepText, idx) => (
                      <motion.li
                        key={stepText}
                        initial={
                          prefersReducedMotion
                            ? undefined
                            : { opacity: 0, x: 10 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.28,
                          delay: idx * 0.045,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="theme-surface flex items-center gap-3 p-3 rounded-2xl bg-[#F7F3EB]/85 dark:bg-[#191613] border border-[#7C5426]/10 dark:border-[#C89456]/12"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#EFE9DD] dark:bg-[#2B241D] border border-[#7C5426]/15 dark:border-[#C89456]/20 text-xs font-semibold text-[#7C5426] dark:text-[#D4A36A] flex items-center justify-center shrink-0 tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm text-[#1F1914] dark:text-[#F3EDE2] leading-snug flex-1">
                          {stepText}
                        </span>
                        {idx === 1 && (
                          <Share
                            aria-hidden="true"
                            className="w-4 h-4 text-[#7C5426] dark:text-[#D4A36A] shrink-0"
                          />
                        )}
                        {idx === 3 && (
                          <PlusSquare
                            aria-hidden="true"
                            className="w-4 h-4 text-[#7C5426] dark:text-[#D4A36A] shrink-0"
                          />
                        )}
                      </motion.li>
                    ))}
                  </ol>

                  {/* Web App link box */}
                  <div className="pt-3 border-t border-[#7C5426]/12 dark:border-[#C89456]/15 space-y-3">
                    <p className="text-xs font-medium text-[#665B50] dark:text-[#A89D90]">
                      Ссылка на веб-приложение (откройте в Safari):
                    </p>

                    <div className="theme-surface p-2.5 pl-3.5 rounded-xl bg-[#F7F3EB] dark:bg-[#191613] border border-[#7C5426]/14 dark:border-[#C89456]/18 flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-medium text-[#7C5426] dark:text-[#E2B780] truncate">
                        {APP_LINKS.webAppUrl}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyLink}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#FCF9F2] dark:bg-[#26211C] text-[#1F1914] dark:text-[#F3EDE2] border border-[#7C5426]/16 dark:border-[#C89456]/22 hover:bg-[#EFE9DD] dark:hover:bg-[#302922] transition-colors shrink-0 cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#5D7A3C] dark:text-[#9CCB6B]" />
                            <span>Скопировано</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#7C5426] dark:text-[#D4A36A]" />
                            <span>Копировать</span>
                          </>
                        )}
                      </button>
                    </div>

                    <a
                      href={APP_LINKS.webAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-medium text-[#FFFBF5] bg-[#7C5426] hover:bg-[#67441D] dark:bg-[#96652E] dark:hover:bg-[#A67237] transition-colors shadow-sm"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Открыть веб-приложение</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="modal-android"
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <ol className="space-y-2.5">
                    {ANDROID_INSTALL_STEPS.map((stepText, idx) => (
                      <motion.li
                        key={stepText}
                        initial={
                          prefersReducedMotion
                            ? undefined
                            : { opacity: 0, x: 10 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.28,
                          delay: idx * 0.05,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="theme-surface flex items-center gap-3 p-3 rounded-2xl bg-[#F7F3EB]/85 dark:bg-[#191613] border border-[#7C5426]/10 dark:border-[#C89456]/12"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#EFE9DD] dark:bg-[#2B241D] border border-[#7C5426]/15 dark:border-[#C89456]/20 text-xs font-semibold text-[#7C5426] dark:text-[#D4A36A] flex items-center justify-center shrink-0 tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm text-[#1F1914] dark:text-[#F3EDE2] leading-snug flex-1">
                          {stepText}
                        </span>
                      </motion.li>
                    ))}
                  </ol>

                  <div className="pt-3 border-t border-[#7C5426]/12 dark:border-[#C89456]/15 space-y-3">
                    <p className="text-xs sm:text-sm text-[#5C5146] dark:text-[#B4A99B] leading-relaxed">
                      Вся информация по установке и актуальный APK-файл
                      находятся в нашем Telegram-канале:
                    </p>

                    <a
                      href={APP_LINKS.apkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-medium text-[#FFFBF5] bg-[#7C5426] hover:bg-[#67441D] dark:bg-[#96652E] dark:hover:bg-[#A67237] transition-colors shadow-sm"
                    >
                      <Send className="w-4 h-4" />
                      <span>Перейти в Telegram-канал (t.me/hisnmuslim_news)</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
