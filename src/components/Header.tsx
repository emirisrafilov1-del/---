import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { APP_LINKS, NAV_LINKS } from '../data/content';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="theme-surface sticky top-0 z-40 border-b border-[#7C5426]/12 dark:border-[#C89456]/15 bg-[#F7F3EB]/88 dark:bg-[#161412]/88 backdrop-blur-md">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#"
          className="font-display text-xl sm:text-[23px] font-semibold tracking-tight text-[#1F1914] dark:text-[#F3EDE2] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5426] dark:focus-visible:ring-[#C89456] rounded-md"
        >
          Хисн аль-Муслим
        </a>

        {/* Zone 2: Navigation links */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A4F44] dark:text-[#BDB2A4]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#7C5426] dark:hover:text-[#E2B780] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#7C5426] dark:after:bg-[#D4A36A] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5426] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme switcher + Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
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
            className="theme-surface relative w-10 h-10 rounded-xl border border-[#7C5426]/18 dark:border-[#C89456]/22 bg-[#FCF9F2] dark:bg-[#211D19] text-[#7C5426] dark:text-[#D4A36A] hover:bg-[#EFE9DD] dark:hover:bg-[#2B2520] flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5426] dark:focus-visible:ring-[#C89456]"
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
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-medium text-[#FFFBF5] bg-[#7C5426] hover:bg-[#67441D] dark:bg-[#96652E] dark:hover:bg-[#A67237] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-[0_2px_8px_rgba(124,84,38,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5426] dark:focus-visible:ring-[#C89456]"
          >
            Открыть приложение
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 rounded-xl border border-[#7C5426]/18 dark:border-[#C89456]/22 bg-[#FCF9F2] dark:bg-[#211D19] text-[#1F1914] dark:text-[#F3EDE2] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5426]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle scroll progress bar */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[#7C5426]/60 via-[#A9753B] to-[#7C5426] dark:from-[#96652E]/60 dark:via-[#D4A36A] dark:to-[#C89456]"
        />
      )}

      {/* Compact mobile navigation drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#7C5426]/12 dark:border-[#C89456]/15 bg-[#FCF9F2] dark:bg-[#1D1A17] px-4 py-4 space-y-2"
          >
            <nav aria-label="Мобильная навигация" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#1F1914] dark:text-[#F3EDE2] hover:bg-[#EFE9DD] dark:hover:bg-[#2A241E] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="pt-2 border-t border-[#7C5426]/10 dark:border-[#C89456]/15">
              <a
                href={APP_LINKS.webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl text-sm font-medium text-[#FFFBF5] bg-[#7C5426] hover:bg-[#67441D] dark:bg-[#96652E] dark:hover:bg-[#A67237] transition-colors"
              >
                Открыть приложение
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
