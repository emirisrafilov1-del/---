import { useState } from 'react';
import { BookOpen, Maximize2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface PhoneMockupProps {
  imageSrc: string;
  alt: string;
  title?: string;
  priority?: boolean;
  enableSheen?: boolean;
  onInspect?: () => void;
  className?: string;
}

export function PhoneMockup({
  imageSrc,
  alt,
  title,
  priority = false,
  enableSheen = false,
  onInspect,
  className = '',
}: PhoneMockupProps) {
  const [hasError, setHasError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const Wrapper = onInspect ? 'button' : 'div';

  return (
    <Wrapper
      type={onInspect ? 'button' : undefined}
      onClick={onInspect}
      aria-label={onInspect && title ? `Открыть скриншот «${title}» крупнее` : undefined}
      className={`group relative block w-full max-w-[276px] mx-auto text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5426] dark:focus-visible:ring-[#C89456] rounded-[34px] ${
        onInspect ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Outer warm metallic/ceramic bezel with exact nested radius math (34px - 9px = 25px) */}
      <div
        className="theme-surface relative rounded-[34px] p-[9px] bg-[#E8E0D2] dark:bg-[#2A241E] border border-[#7C5426]/20 dark:border-[#C89456]/25 shadow-[0_20px_50px_-16px_rgba(74,50,22,0.2),0_4px_12px_-4px_rgba(74,50,22,0.1)] dark:shadow-[0_24px_56px_-16px_rgba(0,0,0,0.68),0_4px_16px_-4px_rgba(0,0,0,0.45)] transition-shadow duration-300 group-hover:shadow-[0_28px_60px_-16px_rgba(124,84,38,0.28),0_6px_16px_-4px_rgba(124,84,38,0.14)] dark:group-hover:shadow-[0_30px_64px_-16px_rgba(0,0,0,0.8)]"
      >
        {/* Inner screen frame matched exactly to 718x1448 screen dimensions */}
        <div className="relative overflow-hidden rounded-[25px] bg-[#FAF7F0] dark:bg-[#1A1612] aspect-[718/1448] border border-black/5 dark:border-white/10">
          {!hasError ? (
            <img
              src={imageSrc}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className="w-full h-full object-cover object-top block transition-transform duration-500 ease-out group-hover:scale-[1.018]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#F7F3EB] to-[#EFE9DD] dark:from-[#211D19] dark:to-[#161412]">
              <div className="w-12 h-12 rounded-2xl bg-[#7C5426]/12 dark:bg-[#C89456]/15 flex items-center justify-center mb-3 text-[#7C5426] dark:text-[#D4A36A]">
                <BookOpen className="w-6 h-6" />
              </div>
              <p className="font-display text-lg font-semibold text-[#1F1914] dark:text-[#F3EDE2]">
                {title || 'Хисн аль-Муслим'}
              </p>
              <p className="text-xs text-[#665B50] dark:text-[#B4A99B] mt-1">
                Место для скриншота интерфейса
              </p>
            </div>
          )}

          {/* Optional glass glint sweep */}
          {enableSheen && !prefersReducedMotion && !hasError && (
            <motion.div
              aria-hidden="true"
              animate={{ x: ['-140%', '240%'] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                repeatDelay: 4.5,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/22 to-transparent skew-x-[-18deg]"
            />
          )}

          {/* Subtle inspect affordance on interactive gallery mockups */}
          {onInspect && !hasError && (
            <span
              aria-hidden="true"
              className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#FCF9F2]/92 dark:bg-[#211D19]/92 border border-[#7C5426]/20 dark:border-[#C89456]/30 text-[#7C5426] dark:text-[#D4A36A] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-sm backdrop-blur-sm"
            >
              <Maximize2 className="w-4 h-4" />
            </span>
          )}
        </div>
      </div>
    </Wrapper>
  );
}
