import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { APP_LINKS, BRAND_INFO, NAV_LINKS } from '../data/content';

export type AppId = 'hisn' | 'znatok' | 'isnad';

interface HeaderProps {
  theme: 'light' | 'dark';
  activeApp: AppId;
  onToggleTheme: () => void;
  onSelectApp: (appId: AppId) => void;
}

export function Header({
  theme,
  activeApp,
  onToggleTheme,
  onSelectApp,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 18);
  });

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href === '#hisn') {
      onSelectApp('hisn');
    } else if (href === '#znatok') {
      onSelectApp('znatok');
    } else if (href === '#isnad') {
      onSelectApp('isnad');
    }
  };

  return (
    <header
      className={`theme-surface sticky top-0 z-40 overflow-x-clip border-b transition-all duration-300 ${
        scrolled
          ? 'border-[#3B3022]/18 dark:border-[#C6B698]/20 bg-[#DDD2BE]/78 dark:bg-[#050504]/80 backdrop-blur-xl shadow-[0_10px_30px_-14px_rgba(32,25,17,0.16)] dark:shadow-[0_12px_34px_-14px_rgba(0,0,0,0.75)]'
          : 'border-[#3B3022]/10 dark:border-[#C6B698]/10 bg-[#DDD2BE]/60 dark:bg-[#050504]/60 backdrop-blur-md'
      }`}
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-4 lg:gap-5">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#"
          className="font-display text-xl sm:text-[22px] font-semibold tracking-tight text-[#090807] dark:text-[#D5C6AA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0C0B] dark:focus-visible:ring-[#C6B698] rounded-md"
        >
          {BRAND_INFO.name}
        </a>

        {/* Zone 2: Navigation links */}
        <nav
          aria-label="Основная навигация"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] xl:text-sm font-medium text-[#473E33] dark:text-[#B4A999]"
        >
          {NAV_LINKS.map((item) => {
            const targetHref =
              item.href === '#hisn' ||
              item.href === '#znatok' ||
              item.href === '#isnad'
                ? '#apps'
                : item.href;

            const isActiveAppLink =
              (item.href === '#hisn' && activeApp === 'hisn') ||
              (item.href === '#znatok' && activeApp === 'znatok') ||
              (item.href === '#isnad' && activeApp === 'isnad');

            return (
              <a
                key={item.href}
                href={targetHref}
                onClick={() => handleNavClick(item.href)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0C0B] rounded-sm ${
                  isActiveAppLink
                    ? 'text-[#090807] dark:text-[#EDE4D3] font-semibold'
                    : 'hover:text-[#090807] dark:hover:text-[#E5D8BF]'
                }`}
              >
                <span>{item.label}</span>
                {isActiveAppLink ? (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#090807] dark:bg-[#C6B698]"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme switcher + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <motion.button
            type="button"
            whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
            onClick={onToggleTheme}
            aria-label={
              theme === 'light'
                ? 'Включить тёмную тему'
                : 'Включить светлую тему'
            }
            title={theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
            className="theme-surface relative w-10 h-10 rounded-xl border border-[#3B3022]/18 dark:border-[#C6B698]/22 bg-[#EFE7D8]/90 dark:bg-[#12110E]/90 text-[#090807] dark:text-[#C6B698] hover:bg-[#D4C6AD] dark:hover:bg-[#1D1B16] flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0C0B] dark:focus-visible:ring-[#C6B698]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'light' ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -65, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 65, scale: 0.7 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-center"
                >
                  <Moon className="w-[18px] h-[18px]" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 65, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -65, scale: 0.7 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-center"
                >
                  <Sun className="w-[18px] h-[18px]" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.a
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            href={APP_LINKS.webAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-3.5 lg:px-4 py-2.5 rounded-xl text-[13px] lg:text-sm font-semibold text-[#F4ECE0] dark:text-[#080706] bg-[#0B0A09] hover:bg-[#1F1C18] dark:bg-[#C6B698] dark:hover:bg-[#D4C5AA] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0C0B] dark:focus-visible:ring-[#C6B698]"
          >
            Хисн аль-Муслим
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-10 h-10 rounded-xl border border-[#3B3022]/18 dark:border-[#C6B698]/22 bg-[#EFE7D8]/90 dark:bg-[#12110E]/90 text-[#090807] dark:text-[#EDE4D3] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0C0B]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator hairline */}
      <div className="relative h-[2px] w-full bg-[#3B3022]/8 dark:bg-[#C6B698]/8">
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#5D4830] via-[#0B0A09] to-[#7A6142] dark:from-[#8C7554] dark:via-[#C7B392] dark:to-[#EFE3CB] shadow-[0_0_8px_rgba(122,97,66,0.45)] dark:shadow-[0_0_10px_rgba(199,179,146,0.5)]"
          />
        )}
      </div>

      {/* Compact mobile & tablet navigation drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#3B3022]/12 dark:border-[#C8B594]/14 bg-[#F6EFE2]/96 dark:bg-[#161411]/96 backdrop-blur-xl px-4 py-4 space-y-2"
          >
            <nav aria-label="Мобильная навигация" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const targetHref =
                  item.href === '#hisn' ||
                  item.href === '#znatok' ||
                  item.href === '#isnad'
                    ? '#apps'
                    : item.href;

                return (
                  <a
                    key={item.href}
                    href={targetHref}
                    onClick={() => handleNavClick(item.href)}
                    className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#191613] dark:text-[#F2ECE1] hover:bg-[#E3D7C1] dark:hover:bg-[#24201B] transition-colors"
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <div className="sm:hidden pt-2 border-t border-[#3B3022]/10 dark:border-[#C8B594]/14">
              <a
                href={APP_LINKS.webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl text-sm font-medium text-[#F7F1E5] dark:text-[#141210] bg-[#1D1915] hover:bg-[#302A23] dark:bg-[#C7B392] dark:hover:bg-[#D5C4A6] transition-colors"
              >
                Открыть Хисн аль-Муслим
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
