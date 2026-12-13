import { useEffect, useState } from 'react';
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
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ANDROID_INSTALL_STEPS,
  APP_LINKS,
  IOS_INSTALL_STEPS,
  WINDOWS_INSTALL_STEPS,
  ZNATOK_ANDROID_INSTALL_STEPS,
  ZNATOK_LINKS,
} from '../data/content';
import { AppId } from './Header';

export type InstallPlatform = 'ios' | 'android' | 'windows';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlatform?: InstallPlatform;
  appId?: AppId;
}

export function detectDevicePlatform(): InstallPlatform {
  if (typeof navigator === 'undefined') return 'ios';
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  if (/windows/i.test(ua)) return 'windows';
  return 'ios';
}

export function InstallModal({
  isOpen,
  onClose,
  initialPlatform,
  appId = 'hisn',
}: InstallModalProps) {
  const [platform, setPlatform] = useState<InstallPlatform>(
    initialPlatform ?? detectDevicePlatform()
  );
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const isZnatok = appId === 'znatok';
  const appTitle = isZnatok ? 'Знаток Исляма' : 'Хисн аль-Муслим';
  const targetUrl = isZnatok ? ZNATOK_LINKS.webAppUrl : APP_LINKS.webAppUrl;
  const androidSteps = isZnatok
    ? ZNATOK_ANDROID_INSTALL_STEPS
    : ANDROID_INSTALL_STEPS;

  useEffect(() => {
    if (isOpen) {
      setPlatform(initialPlatform ?? detectDevicePlatform());
      setCopied(false);
    }
  }, [isOpen, initialPlatform, appId]);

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
      await navigator.clipboard.writeText(targetUrl);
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
          aria-label={`Установка приложения ${appTitle}`}
          className="fixed inset-0 z-50 bg-[#100F0D]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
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
            className="theme-surface relative w-full max-w-lg rounded-[28px] p-5 sm:p-7 bg-[#F6EFE2] dark:bg-[#191714] border border-[#3B3022]/20 dark:border-[#C8B594]/24 shadow-2xl my-auto max-h-[92vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#7A6142] dark:text-[#CBB694]">
                  Ibn Ismail | Tech · Установка приложения
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#191613] dark:text-[#F2ECE1] leading-tight">
                  {appTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть окно"
                className="w-9 h-9 rounded-xl border border-[#3B3022]/18 dark:border-[#C8B594]/22 bg-[#EAE0CD] dark:bg-[#12100E] text-[#191613] dark:text-[#F2ECE1] flex items-center justify-center hover:bg-[#DFD2BA] dark:hover:bg-[#27221C] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Platform Switcher */}
            <div
              role="tablist"
              aria-label="Выбор устройства"
              className="theme-surface grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#E7DAC2] dark:bg-[#12100E] border border-[#3B3022]/12 dark:border-[#C8B594]/16 mb-6"
            >
              <button
                type="button"
                role="tab"
                aria-selected={platform === 'ios'}
                onClick={() => setPlatform('ios')}
                className={`relative px-2 py-2.5 rounded-xl text-[11px] sm:text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5 min-w-0 ${
                  platform === 'ios'
                    ? 'text-[#F7F1E5] dark:text-[#141210]'
                    : 'text-[#52473A] dark:text-[#B4A999] hover:text-[#191613] dark:hover:text-[#F2ECE1]'
                }`}
              >
                {platform === 'ios' && (
                  <motion.span
                    layoutId="modal-platform-tab"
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
                aria-selected={platform === 'android'}
                onClick={() => setPlatform('android')}
                className={`relative px-2 py-2.5 rounded-xl text-[11px] sm:text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5 min-w-0 ${
                  platform === 'android'
                    ? 'text-[#F7F1E5] dark:text-[#141210]'
                    : 'text-[#52473A] dark:text-[#B4A999] hover:text-[#191613] dark:hover:text-[#F2ECE1]'
                }`}
              >
                {platform === 'android' && (
                  <motion.span
                    layoutId="modal-platform-tab"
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
                aria-selected={platform === 'windows'}
                onClick={() => setPlatform('windows')}
                className={`relative px-2 py-2.5 rounded-xl text-[11px] sm:text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5 min-w-0 ${
                  platform === 'windows'
                    ? 'text-[#F7F1E5] dark:text-[#141210]'
                    : 'text-[#52473A] dark:text-[#B4A999] hover:text-[#191613] dark:hover:text-[#F2ECE1]'
                }`}
              >
                {platform === 'windows' && (
                  <motion.span
                    layoutId="modal-platform-tab"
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

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {platform === 'ios' && (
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
                        className="theme-surface flex items-center gap-3 p-3 rounded-2xl bg-[#ECE3D2]/80 dark:bg-[#12100E] border border-[#3B3022]/10 dark:border-[#C8B594]/14"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#DFD2BA] dark:bg-[#27221C] border border-[#3B3022]/15 dark:border-[#C8B594]/20 text-xs font-semibold text-[#191613] dark:text-[#D5C3A5] flex items-center justify-center shrink-0 tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm text-[#191613] dark:text-[#F2ECE1] leading-snug flex-1">
                          {stepText}
                        </span>
                        {idx === 1 && (
                          <Share
                            aria-hidden="true"
                            className="w-4 h-4 text-[#7A6142] dark:text-[#CBB694] shrink-0"
                          />
                        )}
                        {idx === 3 && (
                          <PlusSquare
                            aria-hidden="true"
                            className="w-4 h-4 text-[#7A6142] dark:text-[#CBB694] shrink-0"
                          />
                        )}
                      </motion.li>
                    ))}
                  </ol>

                  <div className="pt-3 border-t border-[#3B3022]/12 dark:border-[#C8B594]/15 space-y-3">
                    <p className="text-xs font-medium text-[#554A3D] dark:text-[#A89D90]">
                      Ссылка на веб-приложение (откройте в Safari):
                    </p>

                    <div className="theme-surface p-2.5 pl-3.5 rounded-xl bg-[#ECE3D2]/80 dark:bg-[#12100E] border border-[#3B3022]/14 dark:border-[#C8B594]/18 flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-medium text-[#7A6142] dark:text-[#D5C3A5] truncate">
                        {targetUrl}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyLink}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#F6EFE2] dark:bg-[#24201B] text-[#191613] dark:text-[#F2ECE1] border border-[#3B3022]/16 dark:border-[#C8B594]/22 hover:bg-[#E7DAC2] dark:hover:bg-[#2F2A23] transition-colors shrink-0 cursor-pointer"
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
                      href={targetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors shadow-sm"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Открыть веб-приложение</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>
                  </div>
                </motion.div>
              )}

              {platform === 'android' && (
                <motion.div
                  key="modal-android"
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <ol className="space-y-2.5">
                    {androidSteps.map((stepText, idx) => (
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
                        className="theme-surface flex items-center gap-3 p-3 rounded-2xl bg-[#ECE3D2]/80 dark:bg-[#12100E] border border-[#3B3022]/10 dark:border-[#C8B594]/14"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#DFD2BA] dark:bg-[#27221C] border border-[#3B3022]/15 dark:border-[#C8B594]/20 text-xs font-semibold text-[#191613] dark:text-[#D5C3A5] flex items-center justify-center shrink-0 tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm text-[#191613] dark:text-[#F2ECE1] leading-snug flex-1">
                          {stepText}
                        </span>
                      </motion.li>
                    ))}
                  </ol>

                  <div className="pt-3 border-t border-[#3B3022]/12 dark:border-[#C8B594]/15 space-y-3">
                    {isZnatok ? (
                      <a
                        href={targetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors shadow-sm min-w-0"
                      >
                        <Globe className="w-4 h-4 shrink-0" />
                        <span className="truncate">Открыть Знаток Исляма в Chrome</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
                      </a>
                    ) : (
                      <>
                        <p className="text-xs sm:text-sm text-[#52473A] dark:text-[#B4A999] leading-relaxed">
                          Вся информация по установке и актуальный APK-файл
                          находятся в нашем Telegram-канале:
                        </p>

                        <a
                          href={APP_LINKS.apkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors shadow-sm min-w-0"
                        >
                          <Send className="w-4 h-4 shrink-0" />
                          <span className="truncate">Перейти в Telegram (t.me/ibn_ismail_tech)</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
                        </a>
                      </>
                    )}
                  </div>
                </motion.div>
              )}

              {platform === 'windows' && (
                <motion.div
                  key="modal-windows"
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <ol className="space-y-2.5">
                    {WINDOWS_INSTALL_STEPS.map((stepText, idx) => (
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
                        className="theme-surface flex items-center gap-3 p-3 rounded-2xl bg-[#ECE3D2]/80 dark:bg-[#12100E] border border-[#3B3022]/10 dark:border-[#C8B594]/14"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#DFD2BA] dark:bg-[#27221C] border border-[#3B3022]/15 dark:border-[#C8B594]/20 text-xs font-semibold text-[#191613] dark:text-[#D5C3A5] flex items-center justify-center shrink-0 tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm text-[#191613] dark:text-[#F2ECE1] leading-snug flex-1">
                          {stepText}
                        </span>
                        {idx === 1 && (
                          <MoreVertical
                            aria-hidden="true"
                            className="w-4 h-4 text-[#7A6142] dark:text-[#CBB694] shrink-0"
                          />
                        )}
                        {idx === 3 && (
                          <Download
                            aria-hidden="true"
                            className="w-4 h-4 text-[#7A6142] dark:text-[#CBB694] shrink-0"
                          />
                        )}
                      </motion.li>
                    ))}
                  </ol>

                  <div className="pt-3 border-t border-[#3B3022]/12 dark:border-[#C8B594]/15 space-y-3">
                    <p className="text-xs font-medium text-[#554A3D] dark:text-[#A89D90]">
                      Ссылка на приложение (откройте обязательно в Google Chrome):
                    </p>

                    <div className="theme-surface p-2.5 pl-3.5 rounded-xl bg-[#ECE3D2]/80 dark:bg-[#12100E] border border-[#3B3022]/14 dark:border-[#C8B594]/18 flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-medium text-[#7A6142] dark:text-[#D5C3A5] truncate">
                        {targetUrl}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyLink}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#F6EFE2] dark:bg-[#24201B] text-[#191613] dark:text-[#F2ECE1] border border-[#3B3022]/16 dark:border-[#C8B594]/22 hover:bg-[#E7DAC2] dark:hover:bg-[#2F2A23] transition-colors shrink-0 cursor-pointer"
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
                      href={targetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors shadow-sm"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Открыть в Google Chrome</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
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
