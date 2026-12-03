import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GALLERY_SCREENS, GalleryScreen } from '../data/content';
import { PhoneMockup } from './PhoneMockup';
import { Reveal } from './Reveal';

export function InterfaceGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();

  const selectedScreen: GalleryScreen | null =
    selectedIndex !== null ? GALLERY_SCREENS[selectedIndex] : null;

  const scrollByCard = (direction: 'prev' | 'next') => {
    if (!scrollRef.current) return;
    const step = 280;
    scrollRef.current.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const goNext = () => {
    setSlideDirection(1);
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GALLERY_SCREENS.length
    );
  };

  const goPrev = () => {
    setSlideDirection(-1);
    setSelectedIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + GALLERY_SCREENS.length) % GALLERY_SCREENS.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSlideDirection(1);
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_SCREENS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSlideDirection(-1);
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_SCREENS.length) % GALLERY_SCREENS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <section id="interface" className="relative py-16 sm:py-24 overflow-hidden">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-[13px] font-medium text-[#7C5426] dark:text-[#D4A36A]">
              Галерея интерфейса
            </p>
            <h2
              className="font-display text-3xl sm:text-[40px] font-semibold text-[#1F1914] dark:text-[#F3EDE2] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Спокойствие в каждом экране
            </h2>
            <p className="text-sm sm:text-base text-[#665B50] dark:text-[#B4A99B] leading-relaxed">
              Нажмите на любой экран смартфона, чтобы рассмотреть детали
              интерфейса ближе.
            </p>
          </div>

          {/* Mobile carousel navigation controls */}
          <div className="flex lg:hidden items-center gap-2 self-start sm:self-end">
            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              onClick={() => scrollByCard('prev')}
              aria-label="Предыдущий экран"
              className="theme-surface w-10 h-10 rounded-xl border border-[#7C5426]/18 dark:border-[#C89456]/22 bg-[#FCF9F2] dark:bg-[#211D19] text-[#1F1914] dark:text-[#F3EDE2] flex items-center justify-center hover:bg-[#EFE9DD] dark:hover:bg-[#2B2520] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              onClick={() => scrollByCard('next')}
              aria-label="Следующий экран"
              className="theme-surface w-10 h-10 rounded-xl border border-[#7C5426]/18 dark:border-[#C89456]/22 bg-[#FCF9F2] dark:bg-[#211D19] text-[#1F1914] dark:text-[#F3EDE2] flex items-center justify-center hover:bg-[#EFE9DD] dark:hover:bg-[#2B2520] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </Reveal>

        {/* Responsive 4-column desktop grid / horizontal snap carousel with vertical breathing room for shadows */}
        <div
          ref={scrollRef}
          className="no-scrollbar flex lg:grid lg:grid-cols-4 gap-5 sm:gap-7 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pt-4 pb-8 lg:py-2 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {GALLERY_SCREENS.map((screen, index) => (
            <Reveal
              key={screen.id}
              delay={index * 0.09}
              className="w-[72vw] max-w-[260px] lg:w-full lg:max-w-none shrink-0 snap-center flex flex-col items-center text-center"
            >
              <motion.div
                whileHover={
                  prefersReducedMotion ? undefined : { y: -8, scale: 1.02 }
                }
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="w-full"
              >
                <PhoneMockup
                  imageSrc={screen.imageSrc}
                  alt={screen.alt}
                  title={screen.title}
                  enableSheen={index === 0 || index === 3}
                  onInspect={() => {
                    setSlideDirection(1);
                    setSelectedIndex(index);
                  }}
                />
              </motion.div>
              <div className="mt-5 space-y-1.5 px-2">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1F1914] dark:text-[#F3EDE2]">
                  {screen.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#665B50] dark:text-[#A89D90] leading-relaxed max-w-[26ch] mx-auto">
                  {screen.caption}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox modal with directional slide animation */}
      <AnimatePresence>
        {selectedScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedScreen.title}
            className="fixed inset-0 z-50 bg-[#161412]/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="theme-surface relative w-full max-w-[400px] rounded-[32px] p-5 sm:p-6 bg-[#FCF9F2] dark:bg-[#211D19] border border-[#7C5426]/20 dark:border-[#C89456]/25 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#1F1914] dark:text-[#F3EDE2]">
                    {selectedScreen.title}
                  </h3>
                  <p className="text-xs text-[#665B50] dark:text-[#A89D90] tabular-nums">
                    {selectedIndex !== null ? `${selectedIndex + 1} / ${GALLERY_SCREENS.length}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Закрыть просмотр"
                  className="w-9 h-9 rounded-xl border border-[#7C5426]/18 dark:border-[#C89456]/22 bg-[#F7F3EB] dark:bg-[#1A1612] text-[#1F1914] dark:text-[#F3EDE2] flex items-center justify-center hover:bg-[#EFE9DD] dark:hover:bg-[#2B2520] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Tightly fitted rounded image container with directional slide */}
              <div className="flex justify-center overflow-hidden">
                <div className="rounded-[24px] overflow-hidden border border-[#7C5426]/16 dark:border-[#C89456]/22 bg-[#FAF7F0] dark:bg-[#161412] inline-flex">
                  <AnimatePresence mode="wait" custom={slideDirection}>
                    <motion.img
                      key={selectedScreen.id}
                      src={selectedScreen.imageSrc}
                      alt={selectedScreen.alt}
                      referrerPolicy="no-referrer"
                      initial={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, x: slideDirection * 32, scale: 0.98 }
                      }
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, x: -slideDirection * 32, scale: 0.98 }
                      }
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="block max-h-[60vh] w-auto object-contain"
                    />
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  onClick={goPrev}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#F7F3EB] dark:bg-[#2B2520] text-[#1F1914] dark:text-[#F3EDE2] border border-[#7C5426]/14 dark:border-[#C89456]/20 hover:bg-[#EFE9DD] dark:hover:bg-[#342D26] transition-colors cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Назад</span>
                </motion.button>
                <p className="text-xs text-[#665B50] dark:text-[#A89D90] text-center line-clamp-2">
                  {selectedScreen.caption}
                </p>
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#F7F3EB] dark:bg-[#2B2520] text-[#1F1914] dark:text-[#F3EDE2] border border-[#7C5426]/14 dark:border-[#C89456]/20 hover:bg-[#EFE9DD] dark:hover:bg-[#342D26] transition-colors cursor-pointer shrink-0"
                >
                  <span>Далее</span>
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
